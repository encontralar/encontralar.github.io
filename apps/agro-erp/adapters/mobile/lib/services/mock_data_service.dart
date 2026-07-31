import '../models/animal_model.dart';
import '../models/marca_model.dart';
import '../models/procedencia_model.dart';
import '../models/usuario_model.dart';
import '../models/pedido_model.dart';
import '../models/pedido_item_model.dart';

class MockDataService {
  static final List<AnimalModel> _animals = [
    AnimalModel(id: 1, codigo: 'BOV', nome: 'Bovino'),
    AnimalModel(id: 2, codigo: 'SUI', nome: 'Suíno'),
  ];

  static final List<MarcaModel> _marcas = [
    MarcaModel(id: 1, codigo: 'MAF', nome: 'Mafrico'),
    MarcaModel(id: 2, codigo: 'AMA', nome: 'Amazomboi'),
  ];

  static final List<ProcedenciaModel> _procedencias = [
    ProcedenciaModel(id: 1, codigo: 'LOC', nome: 'Local'),
    ProcedenciaModel(id: 2, codigo: 'REM', nome: 'Remota'),
  ];

  static final List<UsuarioModel> _usuarios = [
    UsuarioModel(
      id: 1,
      login: 'admin',
      senha: 'admin123',
      nome: 'Administrador',
      email: 'admin@mafrico.com',
      ativo: true,
      dataCriacao: DateTime.now(),
    ),
  ];

  static final List<PedidoModel> _pedidos = [];
  static final List<PedidoItemModel> _pedidoItems = [];
  static int _nextId = 100;

  static Future<List<AnimalModel>> getAnimals() async {
    return List.from(_animals);
  }

  static Future<int> insertAnimal(AnimalModel animal) async {
    final newAnimal = animal.copyWith(id: _nextId++);
    _animals.add(newAnimal);
    return newAnimal.id!;
  }

  static Future<int> updateAnimal(AnimalModel animal) async {
    final index = _animals.indexWhere((a) => a.id == animal.id);
    if (index >= 0) {
      _animals[index] = animal;
      return 1;
    }
    return 0;
  }

  static Future<int> deleteAnimal(int id) async {
    final index = _animals.indexWhere((a) => a.id == id);
    if (index >= 0) {
      _animals.removeAt(index);
      return 1;
    }
    return 0;
  }

  static Future<List<MarcaModel>> getMarcas() async {
    return List.from(_marcas);
  }

  static Future<int> insertMarca(MarcaModel marca) async {
    final newMarca = marca.copyWith(id: _nextId++);
    _marcas.add(newMarca);
    return newMarca.id!;
  }

  static Future<int> updateMarca(MarcaModel marca) async {
    final index = _marcas.indexWhere((m) => m.id == marca.id);
    if (index >= 0) {
      _marcas[index] = marca;
      return 1;
    }
    return 0;
  }

  static Future<int> deleteMarca(int id) async {
    final index = _marcas.indexWhere((m) => m.id == id);
    if (index >= 0) {
      _marcas.removeAt(index);
      return 1;
    }
    return 0;
  }

  static Future<List<ProcedenciaModel>> getProcedencias() async {
    return List.from(_procedencias);
  }

  static Future<int> insertProcedencia(ProcedenciaModel procedencia) async {
    final newProcedencia = procedencia.copyWith(id: _nextId++);
    _procedencias.add(newProcedencia);
    return newProcedencia.id!;
  }

  static Future<int> updateProcedencia(ProcedenciaModel procedencia) async {
    final index = _procedencias.indexWhere((p) => p.id == procedencia.id);
    if (index >= 0) {
      _procedencias[index] = procedencia;
      return 1;
    }
    return 0;
  }

  static Future<int> deleteProcedencia(int id) async {
    final index = _procedencias.indexWhere((p) => p.id == id);
    if (index >= 0) {
      _procedencias.removeAt(index);
      return 1;
    }
    return 0;
  }

  static Future<UsuarioModel?> authenticateUser(
    String login,
    String senha,
  ) async {
    try {
      return _usuarios.firstWhere(
        (u) => u.login == login && u.senha == senha && u.ativo,
      );
    } catch (e) {
      return null;
    }
  }

  static Future<List<UsuarioModel>> getUsuarios() async {
    return List.from(_usuarios);
  }

  static Future<int> insertUsuario(UsuarioModel usuario) async {
    final newUsuario = usuario.copyWith(id: _nextId++);
    _usuarios.add(newUsuario);
    return newUsuario.id!;
  }

  static Future<int> updateUsuario(UsuarioModel usuario) async {
    final index = _usuarios.indexWhere((u) => u.id == usuario.id);
    if (index >= 0) {
      _usuarios[index] = usuario;
      return 1;
    }
    return 0;
  }

  static Future<List<PedidoModel>> getPedidos() async {
    return List.from(_pedidos);
  }

  static Future<int> insertPedido(PedidoModel pedido) async {
    final newPedido = pedido.copyWith(id: _nextId++);
    _pedidos.add(newPedido);
    return newPedido.id!;
  }

  static Future<int> updatePedido(PedidoModel pedido) async {
    final index = _pedidos.indexWhere((p) => p.id == pedido.id);
    if (index >= 0) {
      _pedidos[index] = pedido;
      return 1;
    }
    return 0;
  }

  static Future<List<PedidoItemModel>> getPedidoItems(int pedidoId) async {
    return _pedidoItems.where((item) => item.pedidoId == pedidoId).toList();
  }

  static Future<int> insertPedidoItem(PedidoItemModel item) async {
    final newItem = item.copyWith(id: _nextId++);
    _pedidoItems.add(newItem);
    return newItem.id!;
  }

  static Future<int> updatePedidoTotals(int pedidoId) async {
    final items = _pedidoItems
        .where((item) => item.pedidoId == pedidoId)
        .toList();
    final pedidoIndex = _pedidos.indexWhere((p) => p.id == pedidoId);

    if (pedidoIndex >= 0 && items.isNotEmpty) {
      final pesoTotal = items.fold(0.0, (sum, item) => sum + item.peso);
      final pesoMedio = pesoTotal / items.length;
      final quantidade = items.length;

      _pedidos[pedidoIndex] = _pedidos[pedidoIndex].copyWith(
        pesoTotal: pesoTotal,
        pesoMedio: pesoMedio,
        quantidadeGado: quantidade,
      );
      return 1;
    }
    return 0;
  }
}
