import 'package:flutter/material.dart';
import 'package:shared_preferences/shared_preferences.dart';
import '../services/database_service.dart';
import '../services/security_service.dart';
import '../models/usuario_model.dart';
import 'main_screen.dart';

class LoginScreen extends StatefulWidget {
  const LoginScreen({super.key});

  @override
  State<LoginScreen> createState() => _LoginScreenState();
}

class _LoginScreenState extends State<LoginScreen> {
  final _formKey = GlobalKey<FormState>();
  final _loginController = TextEditingController();
  final _senhaController = TextEditingController();
  bool _isLoading = false;
  bool _obscurePassword = true;
  bool _rememberMe = false;
  bool _isLoggedIn = false;
  bool _isLockedOut = false;
  Duration? _remainingLockoutTime;
  UsuarioModel? _loggedInUser;

  final SecurityService _securityService = SecurityService();

  @override
  void initState() {
    super.initState();
    _checkSecurityStatus();
    _checkAutoLogin();
  }

  Future<void> _checkSecurityStatus() async {
    final status = await _securityService.getSecurityStatus();
    setState(() {
      _isLockedOut = status['isLockedOut'] as bool;
      _remainingLockoutTime = status['remainingLockoutTime'] != null
          ? Duration(minutes: status['remainingLockoutTime'] as int)
          : null;
    });
  }

  Future<void> _checkAutoLogin() async {
    if (_isLockedOut) return;

    final prefs = await SharedPreferences.getInstance();
    final savedLogin = prefs.getString('login');
    final savedSenha = prefs.getString('senha');
    final rememberMe = prefs.getBool('remember_me') ?? false;
    final autoLoginEnabled = prefs.getBool('auto_login_permanent') ?? false;

    // Try to get credentials from secure storage first
    final secureCredentials = await _securityService.getCredentials();
    if (secureCredentials != null) {
      // Use secure credentials
      final login = secureCredentials['login'] ?? '';
      final senha = secureCredentials['password'] ?? '';

      if (login.isNotEmpty && senha.isNotEmpty) {
        _loginController.text = login;
        _senhaController.text = senha;
        setState(() {
          _rememberMe = true;
        });

        await Future.delayed(const Duration(milliseconds: 500));
        await _autoLogin(login, senha);
      }
    } else if (savedLogin != null &&
        savedSenha != null &&
        (rememberMe || autoLoginEnabled)) {
      // Fallback to regular shared preferences
      _loginController.text = savedLogin;
      _senhaController.text = savedSenha;
      setState(() {
        _rememberMe = true;
      });

      await Future.delayed(const Duration(milliseconds: 500));
      await _autoLogin(savedLogin, savedSenha);
    } else {
      setState(() {
        _isLoading = false;
      });
    }
  }

  Future<void> _autoLogin(String login, String senha) async {
    if (_isLockedOut) {
      _showLockoutMessage();
      return;
    }

    setState(() {
      _isLoading = true;
    });

    // Tentar login automático até 3 vezes em caso de falha temporária
    int attempts = 0;
    const maxAttempts = 3;

    while (attempts < maxAttempts) {
      attempts++;

      try {
        final usuario = await DatabaseService.authenticateUser(
          login.trim(),
          senha,
        );

        if (usuario != null && mounted) {
          // Login automático bem-sucedido
          await _securityService.resetLoginAttempts();
          await _securityService.logAccess(
            'auto_login_success',
            'Login automático realizado com sucesso',
            userId: usuario.id?.toString(),
          );

          // Manter credenciais permanentemente
          final prefs = await SharedPreferences.getInstance();
          await prefs.setBool('auto_login_permanent', true);
          await prefs.setString(
            'last_successful_login',
            DateTime.now().toIso8601String(),
          );

          // Store in secure storage
          await _securityService.storeCredentials(login, senha);

          setState(() {
            _loggedInUser = usuario;
            _isLoggedIn = true;
            _isLoading = false;
          });
          return;
        } else {
          // Credenciais inválidas
          await _securityService.incrementLoginAttempts();
          await _securityService.logAccess(
            'auto_login_failed',
            'Tentativa de login automático falhou - credenciais inválidas',
          );

          if (mounted) {
            await _clearSavedCredentials();
            setState(() {
              _isLoading = false;
            });
            WidgetsBinding.instance.addPostFrameCallback((_) {
              if (mounted && context.mounted) {
                ScaffoldMessenger.of(context).showSnackBar(
                  const SnackBar(
                    content: Text(
                      'Credenciais inválidas. Faça login novamente.',
                    ),
                    backgroundColor: Colors.red,
                  ),
                );
              }
            });
          }
          return;
        }
      } catch (e) {
        await _securityService.logAccess(
          'auto_login_error',
          'Erro no login automático: $e',
        );

        if (attempts >= maxAttempts) {
          await _securityService.incrementLoginAttempts();

          if (mounted) {
            setState(() {
              _isLoading = false;
            });
            WidgetsBinding.instance.addPostFrameCallback((_) {
              if (mounted && context.mounted) {
                ScaffoldMessenger.of(context).showSnackBar(
                  SnackBar(
                    content: Text(
                      'Erro de conexão ($attempts/$maxAttempts). Tente novamente.',
                    ),
                    backgroundColor: Colors.orange,
                    action: SnackBarAction(
                      label: 'Tentar',
                      onPressed: () => _autoLogin(login, senha),
                    ),
                  ),
                );
              }
            });
          }
          return;
        } else {
          await Future.delayed(Duration(seconds: attempts));
        }
      }
    }
  }

  Future<void> _clearSavedCredentials() async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.remove('login');
    await prefs.remove('senha');
    await prefs.remove('remember_me');
    await prefs.remove('auto_login_permanent');
    await prefs.remove('last_successful_login');

    // Also clear secure storage
    await _securityService.storeCredentials('', '');
  }

  void _showLockoutMessage() {
    final minutes = _remainingLockoutTime?.inMinutes ?? 15;
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        content: Text(
          'Conta temporariamente bloqueada devido a múltiplas tentativas falhadas. '
          'Tente novamente em $minutes minutos.',
        ),
        backgroundColor: Colors.red,
        duration: const Duration(seconds: 5),
      ),
    );
  }

  Future<void> _login() async {
    if (!_formKey.currentState!.validate()) return;

    if (_isLockedOut) {
      _showLockoutMessage();
      return;
    }

    setState(() {
      _isLoading = true;
    });

    try {
      final usuario = await DatabaseService.authenticateUser(
        _loginController.text.trim(),
        _senhaController.text,
      );

      if (usuario != null) {
        // Login successful - reset attempts and log
        await _securityService.resetLoginAttempts();
        await _securityService.logAccess(
          'login_success',
          'Login manual realizado com sucesso',
          userId: usuario.id?.toString(),
        );

        final prefs = await SharedPreferences.getInstance();
        if (_rememberMe) {
          await prefs.setString('login', _loginController.text.trim());
          await prefs.setString('senha', _senhaController.text);
          await prefs.setBool('remember_me', true);
          await prefs.setBool('auto_login_permanent', true);
          await prefs.setString(
            'last_successful_login',
            DateTime.now().toIso8601String(),
          );

          // Store in secure storage
          await _securityService.storeCredentials(
            _loginController.text.trim(),
            _senhaController.text,
          );
        } else {
          await prefs.remove('login');
          await prefs.remove('senha');
          await prefs.setBool('remember_me', false);
          await prefs.setBool('auto_login_permanent', false);
        }

        if (mounted) {
          setState(() {
            _loggedInUser = usuario;
            _isLoggedIn = true;
            _isLoading = false;
          });
        }
      } else {
        // Login failed - increment attempts
        await _securityService.incrementLoginAttempts();
        await _securityService.logAccess(
          'login_failed',
          'Tentativa de login falhou - credenciais inválidas',
        );

        // Check if now locked out
        await _checkSecurityStatus();

        if (mounted) {
          setState(() {
            _isLoading = false;
          });
          ScaffoldMessenger.of(context).showSnackBar(
            const SnackBar(
              content: Text('Login ou senha inválidos'),
              backgroundColor: Colors.red,
            ),
          );
        }
      }
    } catch (e) {
      await _securityService.logAccess('login_error', 'Erro durante login: $e');

      if (mounted) {
        setState(() {
          _isLoading = false;
        });
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(
            content: Text('Erro ao fazer login: $e'),
            backgroundColor: Colors.red,
          ),
        );
      }
    }
  }

  Future<void> _handleBiometricLogin() async {
    // Placeholder for biometric authentication
    // This will be implemented when biometric packages are properly configured
    ScaffoldMessenger.of(context).showSnackBar(
      const SnackBar(content: Text('Biometria em desenvolvimento')),
    );
  }

  Future<String> _getLastLoginTime() async {
    final prefs = await SharedPreferences.getInstance();
    final iso = prefs.getString('last_successful_login');
    if (iso == null || iso.isEmpty) return 'Nunca';

    try {
      final dt = DateTime.parse(iso).toLocal();
      final diff = DateTime.now().difference(dt);

      if (diff.inSeconds < 60) return 'Agora';
      if (diff.inMinutes < 60) return 'há ${diff.inMinutes} minutos';
      if (diff.inHours < 24) return 'há ${diff.inHours} horas';
      return 'há ${diff.inDays} dias';
    } catch (e) {
      return iso; // fallback: raw stored value
    }
  }

  @override
  Widget build(BuildContext context) {
    // Create a Material 3 color scheme seeded from green and a local ThemeData
    final seedScheme = ColorScheme.fromSeed(
      seedColor: Colors.green,
      brightness: Theme.of(context).brightness,
    );
    final theme = ThemeData(
      colorScheme: seedScheme,
      useMaterial3: true,
      elevatedButtonTheme: ElevatedButtonThemeData(
        style: ElevatedButton.styleFrom(
          backgroundColor: seedScheme.primary,
          foregroundColor: seedScheme.onPrimary,
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(12),
          ),
        ),
      ),
      inputDecorationTheme: InputDecorationTheme(
        border: OutlineInputBorder(borderRadius: BorderRadius.circular(12)),
        filled: true,
        fillColor: seedScheme.surfaceContainerHighest,
        prefixIconColor: seedScheme.primary,
      ),
      cardTheme: CardThemeData(
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
        elevation: 8,
        color: seedScheme.surface,
      ),
      checkboxTheme: CheckboxThemeData(
        fillColor: WidgetStateProperty.all(seedScheme.primary),
      ),
      textTheme: Theme.of(context).textTheme.apply(
        bodyColor: seedScheme.onSurface,
        displayColor: seedScheme.onSurface,
      ),
    );

    // Early returns: show loading or navigate to main screen when logged in
    if (_isLoading) {
      return const Scaffold(body: Center(child: CircularProgressIndicator()));
    }
    if (_isLoggedIn && _loggedInUser != null) {
      return MainScreen(usuario: _loggedInUser!);
    }

    // Show lockout screen if locked out
    if (_isLockedOut) {
      return Scaffold(
        body: Center(
          child: Padding(
            padding: const EdgeInsets.all(32.0),
            child: Card(
              child: Padding(
                padding: const EdgeInsets.all(24.0),
                child: Column(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    const Icon(Icons.lock_clock, size: 64, color: Colors.red),
                    const SizedBox(height: 16),
                    const Text(
                      'Conta Temporariamente Bloqueada',
                      style: TextStyle(
                        fontSize: 20,
                        fontWeight: FontWeight.bold,
                      ),
                      textAlign: TextAlign.center,
                    ),
                    const SizedBox(height: 16),
                    Text(
                      _remainingLockoutTime != null
                          ? 'Devido a múltiplas tentativas de login falhadas, '
                                'sua conta está bloqueada por '
                                '${_remainingLockoutTime!.inMinutes} minutos.'
                          : 'Sua conta está temporariamente bloqueada.',
                      textAlign: TextAlign.center,
                      style: const TextStyle(fontSize: 16),
                    ),
                    const SizedBox(height: 24),
                    ElevatedButton(
                      onPressed: () async {
                        await _checkSecurityStatus();
                        if (!_isLockedOut) {
                          setState(() {});
                        }
                      },
                      child: const Text('Verificar Status'),
                    ),
                  ],
                ),
              ),
            ),
          ),
        ),
      );
    }

    return Theme(
      data: theme,
      child: Scaffold(
        body: Center(
          child: SingleChildScrollView(
            padding: const EdgeInsets.all(32.0),
            child: ConstrainedBox(
              constraints: const BoxConstraints(maxWidth: 400),
              child: Card(
                elevation: 8,
                shape: RoundedRectangleBorder(
                  borderRadius: BorderRadius.circular(16),
                ),
                child: Padding(
                  padding: const EdgeInsets.all(32.0),
                  child: Form(
                    key: _formKey,
                    child: Column(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        Container(
                          padding: const EdgeInsets.all(20),
                          decoration: const BoxDecoration(
                            shape: BoxShape.circle,
                          ),
                          child: Icon(
                            Icons.agriculture,
                            size: 60,
                            color: seedScheme.primary,
                          ),
                        ),
                        const SizedBox(height: 24),
                        Text(
                          'AgroPeso',
                          style: TextStyle(
                            fontSize: 32,
                            fontWeight: FontWeight.bold,
                            color: seedScheme.onSurface,
                          ),
                        ),
                        const SizedBox(height: 8),
                        Text(
                          'Sistema de Pesagem Agropecuária',
                          style: TextStyle(
                            fontSize: 16,
                            color: seedScheme.onSurfaceVariant,
                          ),
                        ),
                        const SizedBox(height: 32),
                        TextFormField(
                          controller: _loginController,
                          decoration: InputDecoration(
                            labelText: 'Login',
                            prefixIcon: const Icon(Icons.person),
                            border: const OutlineInputBorder(),
                          ),
                          validator: (value) {
                            if (value == null || value.trim().isEmpty) {
                              return 'Por favor, digite o login';
                            }
                            return null;
                          },
                          textInputAction: TextInputAction.next,
                        ),
                        const SizedBox(height: 16),
                        TextFormField(
                          controller: _senhaController,
                          obscureText: _obscurePassword,
                          decoration: InputDecoration(
                            labelText: 'Senha',
                            prefixIcon: const Icon(Icons.lock),
                            suffixIcon: IconButton(
                              icon: Icon(
                                _obscurePassword
                                    ? Icons.visibility
                                    : Icons.visibility_off,
                              ),
                              onPressed: () {
                                setState(() {
                                  _obscurePassword = !_obscurePassword;
                                });
                              },
                            ),
                            border: const OutlineInputBorder(),
                          ),
                          validator: (value) {
                            if (value == null || value.isEmpty) {
                              return 'Por favor, digite a senha';
                            }
                            return null;
                          },
                          textInputAction: TextInputAction.done,
                          onFieldSubmitted: (_) => _login(),
                        ),
                        const SizedBox(height: 16),
                        Row(
                          children: [
                            Checkbox(
                              value: _rememberMe,
                              onChanged: (value) {
                                setState(() {
                                  _rememberMe = value ?? false;
                                });
                              },
                            ),
                            Expanded(
                              child: Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  const Text(
                                    'Manter-me logado permanentemente',
                                  ),
                                  if (_rememberMe)
                                    FutureBuilder<String>(
                                      future: _getLastLoginTime(),
                                      builder: (context, snapshot) {
                                        final lastLogin =
                                            snapshot.data ?? 'Carregando...';
                                        return Text(
                                          'Último acesso: $lastLogin',
                                          style: const TextStyle(fontSize: 12),
                                        );
                                      },
                                    ),
                                ],
                              ),
                            ),
                          ],
                        ),
                        const SizedBox(height: 8),
                        // Security status indicator
                        FutureBuilder<Map<String, dynamic>>(
                          future: _securityService.getSecurityStatus(),
                          builder: (context, snapshot) {
                            if (snapshot.hasData) {
                              final status = snapshot.data!;
                              final attempts = status['loginAttempts'] as int;
                              final maxAttempts = status['maxAttempts'] as int;

                              if (attempts > 0) {
                                return Container(
                                  padding: const EdgeInsets.all(8),
                                  decoration: BoxDecoration(
                                    color: attempts >= maxAttempts - 1
                                        ? Colors.red.withValues(alpha: 0.1)
                                        : Colors.orange.withValues(alpha: 0.1),
                                    borderRadius: BorderRadius.circular(8),
                                    border: Border.all(
                                      color: attempts >= maxAttempts - 1
                                          ? Colors.red
                                          : Colors.orange,
                                    ),
                                  ),
                                  child: Text(
                                    'Tentativas restantes: ${maxAttempts - attempts}',
                                    style: TextStyle(
                                      color: attempts >= maxAttempts - 1
                                          ? Colors.red
                                          : Colors.orange,
                                      fontSize: 12,
                                    ),
                                    textAlign: TextAlign.center,
                                  ),
                                );
                              }
                            }
                            return const SizedBox.shrink();
                          },
                        ),
                        const SizedBox(height: 16),
                        // Biometric login option
                        FutureBuilder<bool>(
                          future: _securityService.isBiometricEnabled(),
                          builder: (context, snapshot) {
                            if (snapshot.hasData && snapshot.data == true) {
                              return Column(
                                children: [
                                  const Divider(),
                                  const SizedBox(height: 8),
                                  SizedBox(
                                    width: double.infinity,
                                    child: OutlinedButton.icon(
                                      onPressed: _handleBiometricLogin,
                                      icon: const Icon(Icons.fingerprint),
                                      label: const Text('Login com Biometria'),
                                      style: OutlinedButton.styleFrom(
                                        padding: const EdgeInsets.symmetric(
                                          vertical: 12,
                                        ),
                                      ),
                                    ),
                                  ),
                                  const SizedBox(height: 16),
                                ],
                              );
                            }
                            return const SizedBox.shrink();
                          },
                        ),
                        SizedBox(
                          width: double.infinity,
                          height: 48,
                          child: ElevatedButton(
                            onPressed: _isLoading ? null : _login,
                            child: _isLoading
                                ? const SizedBox(
                                    width: 20,
                                    height: 20,
                                    child: CircularProgressIndicator(
                                      strokeWidth: 2,
                                    ),
                                  )
                                : const Text(
                                    'Entrar',
                                    style: TextStyle(fontSize: 16),
                                  ),
                          ),
                        ),
                        const SizedBox(height: 16),
                        Row(
                          children: [
                            const Spacer(),
                            TextButton(
                              onPressed: () {
                                ScaffoldMessenger.of(context).showSnackBar(
                                  const SnackBar(
                                    content: Text(
                                      'Funcionalidade em desenvolvimento',
                                    ),
                                  ),
                                );
                              },
                              child: const Text(
                                'Esqueceu a senha?',
                                style: TextStyle(fontSize: 14),
                              ),
                            ),
                          ],
                        ),
                      ],
                    ),
                  ),
                ),
              ),
            ),
          ),
        ),
      ),
    );
  }
}
