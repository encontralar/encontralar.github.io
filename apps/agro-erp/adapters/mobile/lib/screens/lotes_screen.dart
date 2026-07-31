import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../models/pedido_model.dart';
import '../models/animal_model.dart';
import '../models/marca_model.dart';
import '../models/procedencia_model.dart';
import '../services/database_service.dart';
import '../controllers/app_controller.dart';
import 'package:intl/intl.dart';

class PedidosScreen extends StatefulWidget {
  const PedidosScreen({super.key});

  @override
  State<PedidosScreen> createState() => _PedidosScreenState();
}

class _PedidosScreenState extends State<PedidosScreen> {
  List<AnimalModel> _animais = [];
  List<MarcaModel> _marcas = [];
  List<ProcedenciaModel> _procedencias = [];

  final _dateFormat = DateFormat('dd/MM/yyyy');

  @override
  void initState() {
    super.initState();
    _loadData();
  }

  Future<void> _loadData() async {
    try {
      final animais = await DatabaseService.getAnimals();
      final marcas = await DatabaseService.getMarcas();
      final procedencias = await DatabaseService.getProcedencias();

      if (!mounted) return;

      setState(() {
        _animais = animais;
        _marcas = marcas;
        _procedencias = procedencias;
      });

      // Carrega os pedidos no AppController
      context.read<AppController>().loadPedidos();
    } catch (e) {
      if (mounted) {
        ScaffoldMessenger.of(
          context,
        ).showSnackBar(SnackBar(content: Text('Erro ao carregar dados: $e')));
      }
    }
  }

  Future<void> _showPedidoDialog([PedidoModel? pedido]) async {
    final isEditing = pedido != null;
    final codigoController = TextEditingController(text: pedido?.codigo ?? '');
    final loteController = TextEditingController(text: pedido?.lote ?? '');
    DateTime dataProducao = pedido?.dataProducao ?? DateTime.now();
    DateTime? dataSaida = pedido?.dataSaida;
    int? marcaId = pedido?.marcaId;
    int? procedenciaId = pedido?.procedenciaId;
    int? animalId = pedido?.animalId;
    String status = pedido?.status ?? 'ABERTO';

    final _ = await showDialog<bool>(
      context: context,
      builder: (context) => StatefulBuilder(
        builder: (context, setDialogState) => AlertDialog(
          title: Text(isEditing ? 'Editar Pedido' : 'Novo Pedido'),
          content: SizedBox(
            width: 400,
            child: SingleChildScrollView(
              child: Column(
                mainAxisSize: MainAxisSize.min,
                children: [
                  TextFormField(
                    controller: codigoController,
                    decoration: const InputDecoration(
                      labelText: 'Código',
                      border: OutlineInputBorder(),
                    ),
                  ),
                  const SizedBox(height: 16),
                  TextFormField(
                    controller: loteController,
                    decoration: const InputDecoration(
                      labelText: 'Lote',
                      border: OutlineInputBorder(),
                    ),
                  ),
                  const SizedBox(height: 16),
                  DropdownButtonFormField<int>(
                    initialValue: marcaId,
                    decoration: const InputDecoration(
                      labelText: 'Marca',
                      border: OutlineInputBorder(),
                    ),
                    items: _marcas.map((marca) {
                      return DropdownMenuItem<int>(
                        value: marca.id,
                        child: Text('${marca.codigo} - ${marca.nome}'),
                      );
                    }).toList(),
                    onChanged: (value) {
                      setDialogState(() {
                        marcaId = value;
                      });
                    },
                  ),
                  const SizedBox(height: 16),
                  DropdownButtonFormField<int>(
                    initialValue: procedenciaId,
                    decoration: const InputDecoration(
                      labelText: 'Procedência',
                      border: OutlineInputBorder(),
                    ),
                    items: _procedencias.map((procedencia) {
                      return DropdownMenuItem<int>(
                        value: procedencia.id,
                        child: Text(
                          '${procedencia.codigo} - ${procedencia.nome}',
                        ),
                      );
                    }).toList(),
                    onChanged: (value) {
                      setDialogState(() {
                        procedenciaId = value;
                      });
                    },
                  ),
                  const SizedBox(height: 16),
                  DropdownButtonFormField<int>(
                    initialValue: animalId,
                    decoration: const InputDecoration(
                      labelText: 'Animal',
                      border: OutlineInputBorder(),
                    ),
                    items: _animais.map((animal) {
                      return DropdownMenuItem<int>(
                        value: animal.id,
                        child: Text('${animal.codigo} - ${animal.nome}'),
                      );
                    }).toList(),
                    onChanged: (value) {
                      setDialogState(() {
                        animalId = value;
                      });
                    },
                  ),
                  const SizedBox(height: 16),
                  ListTile(
                    title: const Text('Data de Produção'),
                    subtitle: Text(_dateFormat.format(dataProducao)),
                    trailing: const Icon(Icons.calendar_today),
                    onTap: () async {
                      final date = await showDatePicker(
                        context: context,
                        initialDate: dataProducao,
                        firstDate: DateTime(2000),
                        lastDate: DateTime(2100),
                      );
                      if (date != null) {
                        setDialogState(() {
                          dataProducao = date;
                        });
                      }
                    },
                  ),
                  if (isEditing) ...[
                    const SizedBox(height: 16),
                    DropdownButtonFormField<String>(
                      initialValue: status,
                      decoration: const InputDecoration(
                        labelText: 'Status',
                        border: OutlineInputBorder(),
                      ),
                      items: const [
                        DropdownMenuItem(
                          value: 'ABERTO',
                          child: Text('Aberto'),
                        ),
                        DropdownMenuItem(
                          value: 'FECHADO',
                          child: Text('Fechado'),
                        ),
                      ],
                      onChanged: (value) {
                        setDialogState(() {
                          status = value ?? 'ABERTO';
                        });
                      },
                    ),
                  ],
                ],
              ),
            ),
          ),
          actions: [
            TextButton(
              onPressed: () => Navigator.of(context).pop(false),
              child: const Text('Cancelar'),
            ),
            ElevatedButton(
              onPressed: () async {
                final currentContext =
                    context; // Store context before async operations

                if (codigoController.text.trim().isEmpty ||
                    loteController.text.trim().isEmpty ||
                    marcaId == null ||
                    procedenciaId == null ||
                    animalId == null) {
                  if (mounted && currentContext.mounted) {
                    ScaffoldMessenger.of(currentContext).showSnackBar(
                      const SnackBar(content: Text('Preencha todos os campos')),
                    );
                  }
                  return;
                }

                try {
                  final novoPedido = PedidoModel(
                    id: pedido?.id,
                    codigo: codigoController.text.trim(),
                    marcaId: marcaId!,
                    procedenciaId: procedenciaId!,
                    animalId: animalId!,
                    dataProducao: dataProducao,
                    dataSaida: dataSaida,
                    lote: loteController.text.trim(),
                    pesoTotal: pedido?.pesoTotal ?? 0.0,
                    pesoMedio: pedido?.pesoMedio ?? 0.0,
                    quantidadeGado: pedido?.quantidadeGado ?? 0,
                    status: status,
                  );

                  if (isEditing) {
                    await currentContext.read<AppController>().updatePedido(
                      novoPedido,
                    );
                  } else {
                    await currentContext.read<AppController>().addPedido(
                      novoPedido,
                    );
                  }

                  if (mounted && currentContext.mounted) {
                    Navigator.of(currentContext).pop(true);
                  }
                } catch (e) {
                  if (mounted && currentContext.mounted) {
                    ScaffoldMessenger.of(currentContext).showSnackBar(
                      SnackBar(content: Text('Erro ao salvar pedido: $e')),
                    );
                  }
                }
              },
              child: Text(isEditing ? 'Atualizar' : 'Criar'),
            ),
          ],
        ),
      ),
    );

    // Não precisa mais recarregar dados manualmente
    // O AppController já notifica os listeners automaticamente
  }

  String _getNomeMarca(int marcaId) {
    final marca = _marcas.firstWhere(
      (m) => m.id == marcaId,
      orElse: () => MarcaModel(codigo: '', nome: 'N/A'),
    );
    return marca.nome;
  }

  String _getNomeProcedencia(int procedenciaId) {
    final procedencia = _procedencias.firstWhere(
      (p) => p.id == procedenciaId,
      orElse: () => ProcedenciaModel(codigo: '', nome: 'N/A'),
    );
    return procedencia.nome;
  }

  String _getNomeAnimal(int animalId) {
    final animal = _animais.firstWhere(
      (a) => a.id == animalId,
      orElse: () => AnimalModel(codigo: '', nome: 'N/A'),
    );
    return animal.nome;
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
      cardTheme: CardThemeData(
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
        elevation: 4,
        color: seedScheme.surface,
      ),
      dataTableTheme: DataTableThemeData(
        headingRowColor: WidgetStateProperty.all(seedScheme.primaryContainer),
        headingTextStyle: TextStyle(
          color: seedScheme.onPrimaryContainer,
          fontWeight: FontWeight.w600,
        ),
        dataRowColor: WidgetStateProperty.all(
          seedScheme.surfaceContainerHighest,
        ),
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
              Row(
                children: [
                  const Icon(Icons.inventory_2, size: 32),
                  const SizedBox(width: 16),
                  const Text(
                    'Gestão de Lotes',
                    style: TextStyle(fontSize: 28, fontWeight: FontWeight.bold),
                  ),
                  const Spacer(),
                  ElevatedButton.icon(
                    onPressed: () => _showPedidoDialog(),
                    icon: const Icon(Icons.add, size: 20),
                    label: const Text(
                      'Novo Lote',
                      style: TextStyle(
                        fontSize: 16,
                        fontWeight: FontWeight.w600,
                      ),
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 24),
              Expanded(
                child: Consumer<AppController>(
                  builder: (context, appController, child) {
                    return Card(
                      elevation: 4,
                      child: SingleChildScrollView(
                        child: DataTable(
                          columns: [
                            DataColumn(
                              label: const Text(
                                'Código',
                                style: TextStyle(fontWeight: FontWeight.bold),
                              ),
                            ),
                            DataColumn(
                              label: const Text(
                                'Lote',
                                style: TextStyle(fontWeight: FontWeight.bold),
                              ),
                            ),
                            DataColumn(
                              label: const Text(
                                'Marca',
                                style: TextStyle(fontWeight: FontWeight.bold),
                              ),
                            ),
                            DataColumn(
                              label: const Text(
                                'Procedência',
                                style: TextStyle(fontWeight: FontWeight.bold),
                              ),
                            ),
                            DataColumn(
                              label: const Text(
                                'Animal',
                                style: TextStyle(fontWeight: FontWeight.bold),
                              ),
                            ),
                            DataColumn(
                              label: const Text(
                                'Data Produção',
                                style: TextStyle(fontWeight: FontWeight.bold),
                              ),
                            ),
                            DataColumn(
                              label: const Text(
                                'Status',
                                style: TextStyle(fontWeight: FontWeight.bold),
                              ),
                            ),
                            DataColumn(
                              label: const Text(
                                'Peso Total',
                                style: TextStyle(fontWeight: FontWeight.bold),
                              ),
                            ),
                            DataColumn(
                              label: const Text(
                                'Qtd. Gado',
                                style: TextStyle(fontWeight: FontWeight.bold),
                              ),
                            ),
                            DataColumn(
                              label: const Text(
                                'Ações',
                                style: TextStyle(fontWeight: FontWeight.bold),
                              ),
                            ),
                          ],
                          rows: appController.pedidos.map((pedido) {
                            return DataRow(
                              cells: [
                                DataCell(Text(pedido.codigo)),
                                DataCell(Text(pedido.lote)),
                                DataCell(Text(_getNomeMarca(pedido.marcaId))),
                                DataCell(
                                  Text(
                                    _getNomeProcedencia(pedido.procedenciaId),
                                  ),
                                ),
                                DataCell(Text(_getNomeAnimal(pedido.animalId))),
                                DataCell(
                                  Text(_dateFormat.format(pedido.dataProducao)),
                                ),
                                DataCell(
                                  Container(
                                    padding: const EdgeInsets.symmetric(
                                      horizontal: 12,
                                      vertical: 6,
                                    ),
                                    decoration: BoxDecoration(
                                      borderRadius: BorderRadius.circular(20),
                                    ),
                                    child: Text(
                                      pedido.status,
                                      style: const TextStyle(
                                        fontWeight: FontWeight.w600,
                                        fontSize: 12,
                                      ),
                                    ),
                                  ),
                                ),
                                DataCell(
                                  Text(
                                    '${pedido.pesoTotal.toStringAsFixed(1)} kg',
                                  ),
                                ),
                                DataCell(
                                  Text(pedido.quantidadeGado.toString()),
                                ),
                                DataCell(
                                  IconButton(
                                    icon: const Icon(Icons.edit),
                                    onPressed: () => _showPedidoDialog(pedido),
                                    tooltip: 'Editar Lote',
                                  ),
                                ),
                              ],
                            );
                          }).toList(),
                        ),
                      ),
                    );
                  },
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
