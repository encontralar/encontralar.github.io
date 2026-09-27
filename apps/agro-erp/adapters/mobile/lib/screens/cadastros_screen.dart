import 'package:flutter/material.dart';
import '../models/animal_model.dart';
import '../models/marca_model.dart';
import '../models/procedencia_model.dart';
import '../services/database_service.dart';

class CadastrosScreen extends StatefulWidget {
  const CadastrosScreen({super.key});

  @override
  State<CadastrosScreen> createState() => _CadastrosScreenState();
}

class _CadastrosScreenState extends State<CadastrosScreen>
    with SingleTickerProviderStateMixin {
  late TabController _tabController;

  @override
  void initState() {
    super.initState();
    _tabController = TabController(length: 3, vsync: this);
  }

  @override
  void dispose() {
    _tabController.dispose();
    super.dispose();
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
      tabBarTheme: TabBarThemeData(
        labelColor: seedScheme.onPrimary,
        unselectedLabelColor: seedScheme.onSurfaceVariant,
        indicator: BoxDecoration(
          color: seedScheme.primary,
          borderRadius: BorderRadius.circular(8),
        ),
      ),
      dataTableTheme: DataTableThemeData(
        headingRowColor: WidgetStateProperty.all(seedScheme.primaryContainer),
        headingTextStyle: TextStyle(
          color: seedScheme.onPrimaryContainer,
          fontWeight: FontWeight.w600,
        ),
        dataRowColor: WidgetStateProperty.all(seedScheme.surfaceContainerHighest),
      ),
    );

    return Theme(
      data: theme,
      child: Scaffold(
        body: Column(
          children: [
            TabBar(
              controller: _tabController,
              tabs: const [
                Tab(text: 'Animais'),
                Tab(text: 'Marcas'),
                Tab(text: 'Procedências'),
              ],
            ),
            Expanded(
              child: TabBarView(
                controller: _tabController,
                children: const [AnimaisTab(), MarcasTab(), ProcedenciasTab()],
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class AnimaisTab extends StatefulWidget {
  const AnimaisTab({super.key});

  @override
  State<AnimaisTab> createState() => _AnimaisTabState();
}

class _AnimaisTabState extends State<AnimaisTab> {
  List<AnimalModel> _animais = [];

  @override
  void initState() {
    super.initState();
    _loadAnimais();
  }

  Future<void> _loadAnimais() async {
    try {
      final animais = await DatabaseService.getAnimals();
      setState(() {
        _animais = animais;
      });
    } catch (e) {
      if (mounted) {
        ScaffoldMessenger.of(
          context,
        ).showSnackBar(SnackBar(content: Text('Erro ao carregar animais: $e')));
      }
    }
  }

  Future<void> _showAnimalDialog([AnimalModel? animal]) async {
    final isEditing = animal != null;
    final codigoController = TextEditingController(text: animal?.codigo ?? '');
    final nomeController = TextEditingController(text: animal?.nome ?? '');

    final result = await showDialog<bool>(
      context: context,
      builder: (context) => AlertDialog(
        title: Text(isEditing ? 'Editar Animal' : 'Novo Animal'),
        content: Column(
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
              controller: nomeController,
              decoration: const InputDecoration(
                labelText: 'Nome',
                border: OutlineInputBorder(),
              ),
            ),
          ],
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.of(context).pop(false),
            child: const Text('Cancelar'),
          ),
          ElevatedButton(
            onPressed: () async {
              if (codigoController.text.trim().isEmpty ||
                  nomeController.text.trim().isEmpty) {
                if (context.mounted) {
                  ScaffoldMessenger.of(context).showSnackBar(
                    const SnackBar(content: Text('Preencha todos os campos')),
                  );
                }
                return;
              }

              try {
                final novoAnimal = AnimalModel(
                  id: animal?.id,
                  codigo: codigoController.text.trim(),
                  nome: nomeController.text.trim(),
                );

                if (isEditing) {
                  await DatabaseService.updateAnimal(novoAnimal);
                } else {
                  await DatabaseService.insertAnimal(novoAnimal);
                }

                if (context.mounted) {
                  Navigator.of(context).pop(true);
                }
              } catch (e) {
                if (context.mounted) {
                  ScaffoldMessenger.of(context).showSnackBar(
                    SnackBar(content: Text('Erro ao salvar animal: $e')),
                  );
                }
              }
            },
            child: Text(isEditing ? 'Atualizar' : 'Criar'),
          ),
        ],
      ),
    );

    if (result == true) {
      _loadAnimais();
    }
  }

  Future<void> _deleteAnimal(AnimalModel animal) async {
    final confirm = await showDialog<bool>(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text('Confirmar Exclusão'),
        content: Text('Deseja realmente excluir o animal "${animal.nome}"?'),
        actions: [
          TextButton(
            onPressed: () => Navigator.of(context).pop(false),
            child: const Text('Cancelar'),
          ),
          ElevatedButton(
            onPressed: () => Navigator.of(context).pop(true),
            style: ElevatedButton.styleFrom(backgroundColor: Colors.red),
            child: const Text('Excluir'),
          ),
        ],
      ),
    );

    if (confirm == true) {
      try {
        await DatabaseService.deleteAnimal(animal.id!);
        _loadAnimais();
        if (mounted) {
          ScaffoldMessenger.of(context).showSnackBar(
            const SnackBar(
              content: Text('Animal excluído com sucesso'),
              backgroundColor: Colors.green,
            ),
          );
        }
      } catch (e) {
        if (mounted) {
          ScaffoldMessenger.of(
            context,
          ).showSnackBar(SnackBar(content: Text('Erro ao excluir animal: $e')));
        }
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.all(16.0),
      child: Column(
        children: [
          Row(
            children: [
              const Text(
                'Animais',
                style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold),
              ),
              const Spacer(),
              ElevatedButton.icon(
                onPressed: () => _showAnimalDialog(),
                icon: const Icon(Icons.add),
                label: const Text('Novo Animal'),
              ),
            ],
          ),
          const SizedBox(height: 16),
          Expanded(
            child: Card(
              child: SingleChildScrollView(
                child: DataTable(
                  columns: const [
                    DataColumn(label: Text('Código')),
                    DataColumn(label: Text('Nome')),
                    DataColumn(label: Text('Ações')),
                  ],
                  rows: _animais.map((animal) {
                    return DataRow(
                      cells: [
                        DataCell(Text(animal.codigo)),
                        DataCell(Text(animal.nome)),
                        DataCell(
                          Row(
                            mainAxisSize: MainAxisSize.min,
                            children: [
                              IconButton(
                                icon: const Icon(Icons.edit),
                                onPressed: () => _showAnimalDialog(animal),
                              ),
                              IconButton(
                                icon: const Icon(Icons.delete),
                                onPressed: () => _deleteAnimal(animal),
                              ),
                            ],
                          ),
                        ),
                      ],
                    );
                  }).toList(),
                ),
              ),
            ),
          ),
        ],
      ),
    );
  }
}

class MarcasTab extends StatefulWidget {
  const MarcasTab({super.key});

  @override
  State<MarcasTab> createState() => _MarcasTabState();
}

class _MarcasTabState extends State<MarcasTab> {
  List<MarcaModel> _marcas = [];

  @override
  void initState() {
    super.initState();
    _loadMarcas();
  }

  Future<void> _loadMarcas() async {
    try {
      final marcas = await DatabaseService.getMarcas();
      setState(() {
        _marcas = marcas;
      });
    } catch (e) {
      if (mounted) {
        ScaffoldMessenger.of(
          context,
        ).showSnackBar(SnackBar(content: Text('Erro ao carregar marcas: $e')));
      }
    }
  }

  Future<void> _showMarcaDialog([MarcaModel? marca]) async {
    final isEditing = marca != null;
    final codigoController = TextEditingController(text: marca?.codigo ?? '');
    final nomeController = TextEditingController(text: marca?.nome ?? '');

    final result = await showDialog<bool>(
      context: context,
      builder: (context) => AlertDialog(
        title: Text(isEditing ? 'Editar Marca' : 'Nova Marca'),
        content: Column(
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
              controller: nomeController,
              decoration: const InputDecoration(
                labelText: 'Nome',
                border: OutlineInputBorder(),
              ),
            ),
          ],
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.of(context).pop(false),
            child: const Text('Cancelar'),
          ),
          ElevatedButton(
            onPressed: () async {
              if (codigoController.text.trim().isEmpty ||
                  nomeController.text.trim().isEmpty) {
                if (context.mounted) {
                  ScaffoldMessenger.of(context).showSnackBar(
                    const SnackBar(content: Text('Preencha todos os campos')),
                  );
                }
                return;
              }

              try {
                final novaMarca = MarcaModel(
                  id: marca?.id,
                  codigo: codigoController.text.trim(),
                  nome: nomeController.text.trim(),
                );

                if (isEditing) {
                  await DatabaseService.updateMarca(novaMarca);
                } else {
                  await DatabaseService.insertMarca(novaMarca);
                }

                if (context.mounted) {
                  Navigator.of(context).pop(true);
                }
              } catch (e) {
                if (context.mounted) {
                  ScaffoldMessenger.of(context).showSnackBar(
                    SnackBar(content: Text('Erro ao salvar marca: $e')),
                  );
                }
              }
            },
            child: Text(isEditing ? 'Atualizar' : 'Criar'),
          ),
        ],
      ),
    );

    if (result == true) {
      _loadMarcas();
    }
  }

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.all(16.0),
      child: Column(
        children: [
          Row(
            children: [
              const Text(
                'Marcas',
                style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold),
              ),
              const Spacer(),
              ElevatedButton.icon(
                onPressed: () => _showMarcaDialog(),
                icon: const Icon(Icons.add),
                label: const Text('Nova Marca'),
              ),
            ],
          ),
          const SizedBox(height: 16),
          Expanded(
            child: Card(
              child: SingleChildScrollView(
                child: DataTable(
                  columns: const [
                    DataColumn(label: Text('Código')),
                    DataColumn(label: Text('Nome')),
                    DataColumn(label: Text('Ações')),
                  ],
                  rows: _marcas.map((marca) {
                    return DataRow(
                      cells: [
                        DataCell(Text(marca.codigo)),
                        DataCell(Text(marca.nome)),
                        DataCell(
                          IconButton(
                            icon: const Icon(Icons.edit),
                            onPressed: () => _showMarcaDialog(marca),
                          ),
                        ),
                      ],
                    );
                  }).toList(),
                ),
              ),
            ),
          ),
        ],
      ),
    );
  }
}

class ProcedenciasTab extends StatefulWidget {
  const ProcedenciasTab({super.key});

  @override
  State<ProcedenciasTab> createState() => _ProcedenciasTabState();
}

class _ProcedenciasTabState extends State<ProcedenciasTab> {
  List<ProcedenciaModel> _procedencias = [];

  @override
  void initState() {
    super.initState();
    _loadProcedencias();
  }

  Future<void> _loadProcedencias() async {
    try {
      final procedencias = await DatabaseService.getProcedencias();
      setState(() {
        _procedencias = procedencias;
      });
    } catch (e) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(content: Text('Erro ao carregar procedências: $e')),
        );
      }
    }
  }

  Future<void> _showProcedenciaDialog([ProcedenciaModel? procedencia]) async {
    final isEditing = procedencia != null;
    final codigoController = TextEditingController(
      text: procedencia?.codigo ?? '',
    );
    final nomeController = TextEditingController(text: procedencia?.nome ?? '');

    final result = await showDialog<bool>(
      context: context,
      builder: (context) => AlertDialog(
        title: Text(isEditing ? 'Editar Procedência' : 'Nova Procedência'),
        content: Column(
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
              controller: nomeController,
              decoration: const InputDecoration(
                labelText: 'Nome',
                border: OutlineInputBorder(),
              ),
            ),
          ],
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.of(context).pop(false),
            child: const Text('Cancelar'),
          ),
          ElevatedButton(
            onPressed: () async {
              if (codigoController.text.trim().isEmpty ||
                  nomeController.text.trim().isEmpty) {
                if (context.mounted) {
                  ScaffoldMessenger.of(context).showSnackBar(
                    const SnackBar(content: Text('Preencha todos os campos')),
                  );
                }
                return;
              }

              try {
                final novaProcedencia = ProcedenciaModel(
                  id: procedencia?.id,
                  codigo: codigoController.text.trim(),
                  nome: nomeController.text.trim(),
                );

                if (isEditing) {
                  await DatabaseService.updateProcedencia(novaProcedencia);
                } else {
                  await DatabaseService.insertProcedencia(novaProcedencia);
                }

                if (context.mounted) {
                  Navigator.of(context).pop(true);
                }
              } catch (e) {
                if (context.mounted) {
                  ScaffoldMessenger.of(context).showSnackBar(
                    SnackBar(content: Text('Erro ao salvar procedência: $e')),
                  );
                }
              }
            },
            child: Text(isEditing ? 'Atualizar' : 'Criar'),
          ),
        ],
      ),
    );

    if (result == true) {
      _loadProcedencias();
    }
  }

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.all(16.0),
      child: Column(
        children: [
          Row(
            children: [
              const Text(
                'Procedências',
                style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold),
              ),
              const Spacer(),
              ElevatedButton.icon(
                onPressed: () => _showProcedenciaDialog(),
                icon: const Icon(Icons.add),
                label: const Text('Nova Procedência'),
              ),
            ],
          ),
          const SizedBox(height: 16),
          Expanded(
            child: Card(
              child: SingleChildScrollView(
                child: DataTable(
                  columns: const [
                    DataColumn(label: Text('Código')),
                    DataColumn(label: Text('Nome')),
                    DataColumn(label: Text('Ações')),
                  ],
                  rows: _procedencias.map((procedencia) {
                    return DataRow(
                      cells: [
                        DataCell(Text(procedencia.codigo)),
                        DataCell(Text(procedencia.nome)),
                        DataCell(
                          IconButton(
                            icon: const Icon(Icons.edit),
                            onPressed: () =>
                                _showProcedenciaDialog(procedencia),
                          ),
                        ),
                      ],
                    );
                  }).toList(),
                ),
              ),
            ),
          ),
        ],
      ),
    );
  }
}
