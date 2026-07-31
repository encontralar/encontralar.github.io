import 'package:flutter/material.dart';
import '../services/serial_service.dart';
import 'package:shared_preferences/shared_preferences.dart';

class ConfigScreen extends StatefulWidget {
  const ConfigScreen({super.key});

  @override
  State<ConfigScreen> createState() => _ConfigScreenState();
}

class _ConfigScreenState extends State<ConfigScreen> {
  final SerialService _serialService = SerialService();

  String? _selectedPort;
  int _baudRate = 9600;
  int _dataBits = 8;
  int _stopBits = 1;
  int _parity = 0; // 0=none, 1=odd, 2=even

  List<String> _availablePorts = [];
  bool _isConnected = false;
  bool _isTesting = false;

  final List<int> _baudRates = [
    1200,
    2400,
    4800,
    9600,
    19200,
    38400,
    57600,
    115200,
  ];
  final List<int> _dataBitsList = [5, 6, 7, 8];
  final List<int> _stopBitsList = [1, 2];
  final List<int> _parityList = [0, 1, 2]; // 0=none, 1=odd, 2=even

  @override
  void initState() {
    super.initState();
    _loadAvailablePorts();
    _loadConfiguration();
  }

  void _loadAvailablePorts() {
    setState(() {
      _availablePorts = SerialService.getAvailablePorts();
    });
  }

  Future<void> _loadConfiguration() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      setState(() {
        _selectedPort = prefs.getString('serial_port');
        _baudRate = prefs.getInt('baud_rate') ?? 9600;
        _dataBits = prefs.getInt('data_bits') ?? 8;
        _stopBits = prefs.getInt('stop_bits') ?? 1;
        _parity = prefs.getInt('parity') ?? 0;
      });
    } catch (e) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(content: Text('Erro ao carregar configuração: $e')),
        );
      }
    }
  }

  Future<void> _saveConfiguration() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      await prefs.setString('serial_port', _selectedPort ?? '');
      await prefs.setInt('baud_rate', _baudRate);
      await prefs.setInt('data_bits', _dataBits);
      await prefs.setInt('stop_bits', _stopBits);
      await prefs.setInt('parity', _parity);

      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(
            content: Text('Configuração salva com sucesso'),
            backgroundColor: Colors.green,
          ),
        );
      }
    } catch (e) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(content: Text('Erro ao salvar configuração: $e')),
        );
      }
    }
  }

  Future<void> _connectSerial() async {
    if (_selectedPort == null) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(content: Text('Selecione uma porta serial')),
        );
      }
      return;
    }

    try {
      _serialService.configure(
        portName: _selectedPort!,
        baudRate: _baudRate,
        dataBits: _dataBits,
        stopBits: _stopBits,
        parity: _parity,
      );

      final connected = await _serialService.connect();

      setState(() {
        _isConnected = connected;
      });

      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(
            content: Text(
              connected ? 'Conectado com sucesso' : 'Falha na conexão',
            ),
            backgroundColor: connected ? Colors.green : Colors.red,
          ),
        );
      }
    } catch (e) {
      if (mounted) {
        ScaffoldMessenger.of(
          context,
        ).showSnackBar(SnackBar(content: Text('Erro na conexão: $e')));
      }
    }
  }

  Future<void> _disconnectSerial() async {
    try {
      await _serialService.disconnect();
      setState(() {
        _isConnected = false;
      });

      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(
            content: Text('Desconectado com sucesso'),
            backgroundColor: Colors.orange,
          ),
        );
      }
    } catch (e) {
      if (mounted) {
        ScaffoldMessenger.of(
          context,
        ).showSnackBar(SnackBar(content: Text('Erro ao desconectar: $e')));
      }
    }
  }

  Future<void> _testConnection() async {
    if (!_isConnected) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(content: Text('Conecte-se primeiro à porta serial')),
        );
      }
      return;
    }

    setState(() {
      _isTesting = true;
    });

    try {
      final testResult = await _serialService.testConnection();

      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(
            content: Text(
              testResult ? 'Teste realizado com sucesso' : 'Falha no teste',
            ),
            backgroundColor: testResult ? Colors.green : Colors.red,
          ),
        );
      }
    } catch (e) {
      if (mounted) {
        ScaffoldMessenger.of(
          context,
        ).showSnackBar(SnackBar(content: Text('Erro no teste: $e')));
      }
    } finally {
      setState(() {
        _isTesting = false;
      });
    }
  }

  String _getParityName(int parity) {
    switch (parity) {
      case 0:
        return 'Nenhuma';
      case 1:
        return 'Ímpar';
      case 2:
        return 'Par';
      default:
        return 'Nenhuma';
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
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
        elevation: 4,
        color: seedScheme.surface,
      ),
      textTheme: Theme.of(context).textTheme.apply(
        bodyColor: seedScheme.onSurface,
        displayColor: seedScheme.onSurface,
      ),
    );

    return Theme(
      data: theme,
      child: Scaffold(
        body: Padding(
          padding: const EdgeInsets.all(16.0),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              const Text(
                'Configurações',
                style: TextStyle(fontSize: 24, fontWeight: FontWeight.bold),
              ),
              const SizedBox(height: 32),
              Expanded(
                child: Row(
                  children: [
                    Expanded(
                      child: Card(
                        child: Padding(
                          padding: const EdgeInsets.all(16.0),
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              const Text(
                                'Configuração da Balança',
                                style: TextStyle(
                                  fontSize: 20,
                                  fontWeight: FontWeight.bold,
                                ),
                              ),
                              const SizedBox(height: 24),
                              DropdownButtonFormField<String>(
                                initialValue: _selectedPort,
                                decoration: const InputDecoration(
                                  labelText: 'Porta Serial',
                                  border: OutlineInputBorder(),
                                ),
                                items: _availablePorts.map((port) {
                                  return DropdownMenuItem<String>(
                                    value: port,
                                    child: Text(port),
                                  );
                                }).toList(),
                                onChanged: (value) {
                                  setState(() {
                                    _selectedPort = value;
                                  });
                                },
                              ),
                              const SizedBox(height: 16),
                              DropdownButtonFormField<int>(
                                initialValue: _baudRate,
                                decoration: const InputDecoration(
                                  labelText: 'Baud Rate',
                                  border: OutlineInputBorder(),
                                ),
                                items: _baudRates.map((rate) {
                                  return DropdownMenuItem<int>(
                                    value: rate,
                                    child: Text(rate.toString()),
                                  );
                                }).toList(),
                                onChanged: (value) {
                                  setState(() {
                                    _baudRate = value ?? 9600;
                                  });
                                },
                              ),
                              const SizedBox(height: 16),
                              Row(
                                children: [
                                  Expanded(
                                    child: DropdownButtonFormField<int>(
                                      initialValue: _dataBits,
                                      decoration: const InputDecoration(
                                        labelText: 'Data Bits',
                                        border: OutlineInputBorder(),
                                      ),
                                      items: _dataBitsList.map((bits) {
                                        return DropdownMenuItem<int>(
                                          value: bits,
                                          child: Text(bits.toString()),
                                        );
                                      }).toList(),
                                      onChanged: (value) {
                                        setState(() {
                                          _dataBits = value ?? 8;
                                        });
                                      },
                                    ),
                                  ),
                                  const SizedBox(width: 16),
                                  Expanded(
                                    child: DropdownButtonFormField<int>(
                                      initialValue: _stopBits,
                                      decoration: const InputDecoration(
                                        labelText: 'Stop Bits',
                                        border: OutlineInputBorder(),
                                      ),
                                      items: _stopBitsList.map((bits) {
                                        return DropdownMenuItem<int>(
                                          value: bits,
                                          child: Text(bits.toString()),
                                        );
                                      }).toList(),
                                      onChanged: (value) {
                                        setState(() {
                                          _stopBits = value ?? 1;
                                        });
                                      },
                                    ),
                                  ),
                                ],
                              ),
                              const SizedBox(height: 16),
                              DropdownButtonFormField<int>(
                                initialValue: _parity,
                                decoration: const InputDecoration(
                                  labelText: 'Paridade',
                                  border: OutlineInputBorder(),
                                ),
                                items: _parityList.map((parity) {
                                  return DropdownMenuItem<int>(
                                    value: parity,
                                    child: Text(_getParityName(parity)),
                                  );
                                }).toList(),
                                onChanged: (value) {
                                  setState(() {
                                    _parity = value ?? 0;
                                  });
                                },
                              ),
                              const SizedBox(height: 24),
                              Row(
                                children: [
                                  ElevatedButton(
                                    onPressed: _saveConfiguration,
                                    child: const Text('Salvar Configuração'),
                                  ),
                                  const SizedBox(width: 16),
                                  ElevatedButton(
                                    onPressed: () {
                                      _loadAvailablePorts();
                                      if (mounted) {
                                        ScaffoldMessenger.of(
                                          context,
                                        ).showSnackBar(
                                          const SnackBar(
                                            content: Text('Portas atualizadas'),
                                          ),
                                        );
                                      }
                                    },
                                    child: const Text('Atualizar Portas'),
                                  ),
                                ],
                              ),
                            ],
                          ),
                        ),
                      ),
                    ),
                    const SizedBox(width: 16),
                    Expanded(
                      child: Card(
                        child: Padding(
                          padding: const EdgeInsets.all(16.0),
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              const Text(
                                'Status da Conexão',
                                style: TextStyle(
                                  fontSize: 20,
                                  fontWeight: FontWeight.bold,
                                ),
                              ),
                              const SizedBox(height: 24),
                              Container(
                                padding: const EdgeInsets.all(16.0),
                                decoration: BoxDecoration(
                                  color: _isConnected
                                      ? Colors.green.shade100
                                      : Colors.red.shade100,
                                  borderRadius: BorderRadius.circular(8),
                                ),
                                child: Row(
                                  children: [
                                    Icon(
                                      _isConnected
                                          ? Icons.link
                                          : Icons.link_off,
                                      color: _isConnected
                                          ? Colors.green
                                          : Colors.red,
                                      size: 32,
                                    ),
                                    const SizedBox(width: 16),
                                    Text(
                                      _isConnected
                                          ? 'Conectado'
                                          : 'Desconectado',
                                      style: TextStyle(
                                        fontSize: 18,
                                        fontWeight: FontWeight.bold,
                                        color: _isConnected
                                            ? Colors.green
                                            : Colors.red,
                                      ),
                                    ),
                                  ],
                                ),
                              ),
                              const SizedBox(height: 24),
                              if (_isConnected) ...[
                                SizedBox(
                                  width: double.infinity,
                                  child: ElevatedButton(
                                    onPressed: _disconnectSerial,
                                    style: ElevatedButton.styleFrom(
                                      backgroundColor: Colors.orange,
                                      foregroundColor: Colors.white,
                                    ),
                                    child: const Text('Desconectar'),
                                  ),
                                ),
                                const SizedBox(height: 16),
                                SizedBox(
                                  width: double.infinity,
                                  child: ElevatedButton(
                                    onPressed: _isTesting
                                        ? null
                                        : _testConnection,
                                    child: _isTesting
                                        ? const Row(
                                            mainAxisAlignment:
                                                MainAxisAlignment.center,
                                            children: [
                                              SizedBox(
                                                width: 16,
                                                height: 16,
                                                child:
                                                    CircularProgressIndicator(
                                                      strokeWidth: 2,
                                                    ),
                                              ),
                                              SizedBox(width: 8),
                                              Text('Testando...'),
                                            ],
                                          )
                                        : const Text('Testar Conexão'),
                                  ),
                                ),
                              ] else ...[
                                SizedBox(
                                  width: double.infinity,
                                  child: ElevatedButton(
                                    onPressed: _connectSerial,
                                    style: ElevatedButton.styleFrom(
                                      backgroundColor: Colors.blue,
                                      foregroundColor: Colors.white,
                                    ),
                                    child: const Text('Conectar'),
                                  ),
                                ),
                              ],
                              if (_serialService.weightStream != null) ...[
                                const SizedBox(height: 24),
                                const Text(
                                  'Peso em Tempo Real',
                                  style: TextStyle(
                                    fontSize: 16,
                                    fontWeight: FontWeight.bold,
                                  ),
                                ),
                                const SizedBox(height: 8),
                                StreamBuilder<double>(
                                  stream: _serialService.weightStream,
                                  builder: (context, snapshot) {
                                    if (snapshot.hasData) {
                                      return Container(
                                        padding: const EdgeInsets.all(16.0),
                                        decoration: BoxDecoration(
                                          color: Colors.black,
                                          borderRadius: BorderRadius.circular(
                                            8,
                                          ),
                                        ),
                                        child: Text(
                                          '${snapshot.data!.toStringAsFixed(2)} kg',
                                          style: const TextStyle(
                                            fontSize: 24,
                                            fontWeight: FontWeight.bold,
                                            color: Colors.green,
                                            fontFamily: 'monospace',
                                          ),
                                        ),
                                      );
                                    } else {
                                      return const Text('Aguardando dados...');
                                    }
                                  },
                                ),
                              ],
                            ],
                          ),
                        ),
                      ),
                    ),
                  ],
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }

  @override
  void dispose() {
    _serialService.dispose();
    super.dispose();
  }
}
