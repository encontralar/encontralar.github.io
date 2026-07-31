import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../models/pedido_model.dart';
import '../models/pedido_item_model.dart';
import '../services/database_service.dart';
import '../services/serial_service.dart';
import '../controllers/app_controller.dart';

class PesagemScreen extends StatefulWidget {
  const PesagemScreen({super.key});

  @override
  State<PesagemScreen> createState() => _PesagemScreenState();
}

class _PesagemScreenState extends State<PesagemScreen> {
  final _tipoCorteController = TextEditingController();
  String _sexoSelecionado = 'M';
  PedidoModel? _pedidoSelecionado;
  double _pesoAtual = 0.0;
  final bool _balancaConectada = false;

  @override
  void initState() {
    super.initState();
    _initSerial();
  }

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    _loadPedidos();
  }

  @override
  void dispose() {
    _tipoCorteController.dispose();
    super.dispose();
  }

  Future<void> _loadPedidos() async {
    try {
      // Carrega os pedidos usando o AppController
      final appController = context.read<AppController>();
      await appController.loadPedidos();
    } catch (e) {
      // Agendar para mostrar o SnackBar após o frame ser construído
      WidgetsBinding.instance.addPostFrameCallback((_) {
        if (mounted) {
          ScaffoldMessenger.of(context).showSnackBar(
            SnackBar(content: Text('Erro ao carregar pedidos: $e')),
          );
        }
      });
    }
  }

  void _initSerial() {
    final serialService = SerialService();
    serialService.weightStream?.listen((peso) {
      setState(() {
        _pesoAtual = peso;
      });
    });
  }

  Future<void> _registrarPesagem() async {
    if (_pedidoSelecionado == null) {
      WidgetsBinding.instance.addPostFrameCallback((_) {
        if (mounted) {
          ScaffoldMessenger.of(
            context,
          ).showSnackBar(const SnackBar(content: Text('Selecione um pedido')));
        }
      });
      return;
    }

    if (_tipoCorteController.text.trim().isEmpty) {
      WidgetsBinding.instance.addPostFrameCallback((_) {
        if (mounted) {
          ScaffoldMessenger.of(context).showSnackBar(
            const SnackBar(content: Text('Digite o tipo de corte')),
          );
        }
      });
      return;
    }

    if (_pesoAtual <= 0) {
      WidgetsBinding.instance.addPostFrameCallback((_) {
        if (mounted) {
          ScaffoldMessenger.of(context).showSnackBar(
            const SnackBar(content: Text('Peso deve ser maior que zero')),
          );
        }
      });
      return;
    }

    try {
      final appController = context.read<AppController>();
      final items = await DatabaseService.getPedidoItems(
        _pedidoSelecionado!.id!,
      );
      final numeroItem = items.length + 1;

      final item = PedidoItemModel(
        pedidoId: _pedidoSelecionado!.id!,
        numeroItem: numeroItem,
        tipoCorte: _tipoCorteController.text.trim(),
        peso: _pesoAtual,
        dataPesagem: DateTime.now(),
        sexo: _sexoSelecionado,
      );

      await DatabaseService.insertPedidoItem(item);
      await appController.updatePedidoTotals(_pedidoSelecionado!.id!);

      _tipoCorteController.clear();
      setState(() {
        _pesoAtual = 0.0;
      });

      WidgetsBinding.instance.addPostFrameCallback((_) {
        if (mounted) {
          ScaffoldMessenger.of(context).showSnackBar(
            SnackBar(
              content: Text('Item $numeroItem registrado com sucesso'),
              backgroundColor: Colors.green,
            ),
          );
        }
      });
    } catch (e) {
      WidgetsBinding.instance.addPostFrameCallback((_) {
        if (mounted) {
          ScaffoldMessenger.of(context).showSnackBar(
            SnackBar(content: Text('Erro ao registrar pesagem: $e')),
          );
        }
      });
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
          textStyle: const TextStyle(fontWeight: FontWeight.w600, fontSize: 18),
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
        elevation: 6,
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
          padding: const EdgeInsets.all(24.0),
          child: Column(
            children: [
              Card(
                elevation: 4,
                child: Padding(
                  padding: const EdgeInsets.all(24.0),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Row(
                        children: [
                          const Icon(Icons.inventory_2, size: 24),
                          const SizedBox(width: 12),
                          const Text(
                            'Seleção de Lote',
                            style: TextStyle(
                              fontSize: 20,
                              fontWeight: FontWeight.bold,
                            ),
                          ),
                        ],
                      ),
                      const SizedBox(height: 16),
                      Consumer<AppController>(
                        builder: (context, appController, child) {
                          // Verifica se o pedido selecionado ainda está na lista
                          if (_pedidoSelecionado != null &&
                              !appController.pedidosAbertos.any(
                                (p) => p.id == _pedidoSelecionado!.id,
                              )) {
                            WidgetsBinding.instance.addPostFrameCallback((_) {
                              setState(() {
                                _pedidoSelecionado = null;
                              });
                            });
                          }

                          return DropdownButtonFormField<PedidoModel>(
                            initialValue: _pedidoSelecionado,
                            decoration: InputDecoration(
                              labelText: 'Selecionar Lote',
                              prefixIcon: const Icon(Icons.inventory),
                              border: OutlineInputBorder(
                                borderRadius: BorderRadius.circular(12),
                              ),
                            ),
                            items: appController.pedidosAbertos.map((pedido) {
                              return DropdownMenuItem<PedidoModel>(
                                value: pedido,
                                child: Text(
                                  '${pedido.codigo} - ${pedido.lote}',
                                ),
                              );
                            }).toList(),
                            onChanged: (PedidoModel? value) {
                              setState(() {
                                _pedidoSelecionado = value;
                              });
                            },
                          );
                        },
                      ),
                    ],
                  ),
                ),
              ),
              const SizedBox(height: 24),
              Expanded(
                child: Row(
                  children: [
                    Expanded(
                      flex: 2,
                      child: Card(
                        elevation: 6,
                        child: Padding(
                          padding: const EdgeInsets.all(24.0),
                          child: Column(
                            children: [
                              Row(
                                children: [
                                  const Icon(Icons.monitor_weight, size: 28),
                                  const SizedBox(width: 12),
                                  const Text(
                                    'Peso Atual',
                                    style: TextStyle(
                                      fontSize: 22,
                                      fontWeight: FontWeight.bold,
                                    ),
                                  ),
                                ],
                              ),
                              const SizedBox(height: 24),
                              Container(
                                width: double.infinity,
                                padding: const EdgeInsets.all(32.0),
                                decoration: BoxDecoration(
                                  borderRadius: BorderRadius.circular(16),
                                ),
                                child: Column(
                                  children: [
                                    Text(
                                      _pesoAtual.toStringAsFixed(2),
                                      style: const TextStyle(
                                        fontSize: 64,
                                        fontWeight: FontWeight.bold,
                                        fontFamily: 'monospace',
                                      ),
                                    ),
                                    const Text(
                                      'kg',
                                      style: TextStyle(
                                        fontSize: 24,
                                        fontWeight: FontWeight.w500,
                                      ),
                                    ),
                                  ],
                                ),
                              ),
                              const SizedBox(height: 24),
                              Container(
                                padding: const EdgeInsets.symmetric(
                                  horizontal: 16,
                                  vertical: 12,
                                ),
                                decoration: BoxDecoration(
                                  borderRadius: BorderRadius.circular(8),
                                ),
                                child: Row(
                                  mainAxisAlignment: MainAxisAlignment.center,
                                  children: [
                                    Icon(
                                      _balancaConectada
                                          ? Icons.wifi
                                          : Icons.wifi_off,
                                      size: 20,
                                    ),
                                    const SizedBox(width: 8),
                                    Text(
                                      _balancaConectada
                                          ? 'Balança Conectada'
                                          : 'Balança Desconectada',
                                      style: const TextStyle(
                                        fontWeight: FontWeight.w600,
                                      ),
                                    ),
                                  ],
                                ),
                              ),
                            ],
                          ),
                        ),
                      ),
                    ),
                    const SizedBox(width: 24),
                    Expanded(
                      flex: 1,
                      child: Card(
                        elevation: 6,
                        child: Padding(
                          padding: const EdgeInsets.all(24.0),
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Row(
                                children: [
                                  const Icon(Icons.edit_note, size: 28),
                                  const SizedBox(width: 12),
                                  const Text(
                                    'Dados do Item',
                                    style: TextStyle(
                                      fontSize: 22,
                                      fontWeight: FontWeight.bold,
                                    ),
                                  ),
                                ],
                              ),
                              const SizedBox(height: 16),
                              TextFormField(
                                controller: _tipoCorteController,
                                decoration: InputDecoration(
                                  labelText: 'Tipo de Corte',
                                  prefixIcon: const Icon(Icons.content_cut),
                                  border: OutlineInputBorder(
                                    borderRadius: BorderRadius.circular(12),
                                  ),
                                ),
                              ),
                              const SizedBox(height: 20),
                              DropdownButtonFormField<String>(
                                initialValue: _sexoSelecionado,
                                decoration: InputDecoration(
                                  labelText: 'Sexo',
                                  prefixIcon: const Icon(Icons.pets),
                                  border: OutlineInputBorder(
                                    borderRadius: BorderRadius.circular(12),
                                  ),
                                ),
                                items: const [
                                  DropdownMenuItem(
                                    value: 'M',
                                    child: Text('Macho'),
                                  ),
                                  DropdownMenuItem(
                                    value: 'F',
                                    child: Text('Fêmea'),
                                  ),
                                ],
                                onChanged: (String? value) {
                                  setState(() {
                                    _sexoSelecionado = value ?? 'M';
                                  });
                                },
                              ),
                              const SizedBox(height: 32),
                              SizedBox(
                                width: double.infinity,
                                height: 56,
                                child: ElevatedButton.icon(
                                  onPressed: _registrarPesagem,
                                  icon: const Icon(Icons.save_alt, size: 24),
                                  label: const Text(
                                    'Registrar Pesagem',
                                    style: TextStyle(
                                      fontSize: 18,
                                      fontWeight: FontWeight.w600,
                                    ),
                                  ),
                                ),
                              ),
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
}
