// TODO: Implementar migrações de banco de dados
// TODO: Adicionar índices para otimização de consultas
// TODO: Implementar backup e restore do banco
// TODO: Adicionar criptografia de dados sensíveis
// TODO: Implementar sincronização com servidor
// TODO: Adicionar validação de integridade de dados
// TODO: Implementar cache de consultas frequentes
// TODO: Adicionar logging de operações de banco

import 'package:sqflite/sqflite.dart';
import 'package:path/path.dart';
import 'dart:io';
import '../models/animal_model.dart';
import '../models/marca_model.dart';
import '../models/procedencia_model.dart';
import '../models/usuario_model.dart';
import '../models/pedido_model.dart';
import '../models/pedido_item_model.dart';
import 'mock_data_service.dart';

class DatabaseService {
  static Database? _database;
  static const String _databaseName = 'mafrico_flutter.db';
  static const int _databaseVersion = 1;
  static bool _initialized = false;

  static Future<Database> get database async {
    if (_database != null) return _database!;
    _database = await _initDatabase();
    return _database!;
  }

  static Future<void> initialize() async {
    if (_initialized) return;

    if (Platform.isLinux || Platform.isWindows || Platform.isMacOS) {
      // For desktop platforms, we'll need to handle this differently
      // For now, let's skip database initialization and use mock data
      _initialized = true;
      return;
    }

    await database;
    _initialized = true;
  }

  static Future<Database> _initDatabase() async {
    // For mobile platforms only
    if (Platform.isAndroid || Platform.isIOS) {
      String path = join(await getDatabasesPath(), _databaseName);
      return await openDatabase(
        path,
        version: _databaseVersion,
        onCreate: _createTables,
        onUpgrade: _onUpgrade,
      );
    }

    // For desktop platforms, throw an error
    throw UnsupportedError('Desktop database not supported in this build');
  }

  static Future<void> _createTables(Database db, int version) async {
    await db.execute('''
      CREATE TABLE animals (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        codigo TEXT NOT NULL UNIQUE,
        nome TEXT NOT NULL
      )
    ''');

    await db.execute('''
      CREATE TABLE marcas (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        codigo TEXT NOT NULL UNIQUE,
        nome TEXT NOT NULL
      )
    ''');

    await db.execute('''
      CREATE TABLE procedencias (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        codigo TEXT NOT NULL UNIQUE,
        nome TEXT NOT NULL
      )
    ''');

    await db.execute('''
      CREATE TABLE usuarios (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        login TEXT NOT NULL UNIQUE,
        senha TEXT NOT NULL,
        nome TEXT NOT NULL,
        email TEXT,
        ativo INTEGER NOT NULL DEFAULT 1,
        data_criacao INTEGER
      )
    ''');

    await db.execute('''
      CREATE TABLE pedidos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        codigo TEXT NOT NULL UNIQUE,
        marca_id INTEGER NOT NULL,
        procedencia_id INTEGER NOT NULL,
        animal_id INTEGER NOT NULL,
        data_producao INTEGER NOT NULL,
        data_saida INTEGER,
        lote TEXT NOT NULL,
        peso_total REAL NOT NULL DEFAULT 0.0,
        peso_medio REAL NOT NULL DEFAULT 0.0,
        quantidade_gado INTEGER NOT NULL DEFAULT 0,
        status TEXT NOT NULL DEFAULT 'ABERTO',
        FOREIGN KEY (marca_id) REFERENCES marcas (id),
        FOREIGN KEY (procedencia_id) REFERENCES procedencias (id),
        FOREIGN KEY (animal_id) REFERENCES animals (id)
      )
    ''');

    await db.execute('''
      CREATE TABLE pedido_items (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        pedido_id INTEGER NOT NULL,
        numero_item INTEGER NOT NULL,
        tipo_corte TEXT NOT NULL,
        peso REAL NOT NULL,
        data_pesagem INTEGER NOT NULL,
        sexo TEXT NOT NULL,
        FOREIGN KEY (pedido_id) REFERENCES pedidos (id),
        UNIQUE(pedido_id, numero_item)
      )
    ''');

    await _insertDefaultData(db);
  }

  static Future<void> _onUpgrade(
    Database db,
    int oldVersion,
    int newVersion,
  ) async {}

  static Future<void> _insertDefaultData(Database db) async {
    await db.insert('usuarios', {
      'login': 'admin',
      'senha': 'admin123',
      'nome': 'Administrador',
      'email': 'admin@mafrico.com',
      'ativo': 1,
      'data_criacao': DateTime.now().millisecondsSinceEpoch,
    });

    await db.insert('animals', {'codigo': 'BOV', 'nome': 'Bovino'});

    await db.insert('animals', {'codigo': 'SUI', 'nome': 'Suíno'});

    await db.insert('marcas', {'codigo': 'MAF', 'nome': 'Mafrico'});

    await db.insert('procedencias', {'codigo': 'LOC', 'nome': 'Local'});
  }

  static Future<void> close() async {
    final db = await database;
    await db.close();
    _database = null;
  }

  static Future<List<AnimalModel>> getAnimals() async {
    if (Platform.isLinux || Platform.isWindows || Platform.isMacOS) {
      return MockDataService.getAnimals();
    }
    final db = await database;
    final List<Map<String, dynamic>> maps = await db.query('animals');
    return List.generate(maps.length, (i) => AnimalModel.fromMap(maps[i]));
  }

  static Future<int> insertAnimal(AnimalModel animal) async {
    if (Platform.isLinux || Platform.isWindows || Platform.isMacOS) {
      return MockDataService.insertAnimal(animal);
    }
    final db = await database;
    return await db.insert('animals', animal.toMap());
  }

  static Future<int> updateAnimal(AnimalModel animal) async {
    if (Platform.isLinux || Platform.isWindows || Platform.isMacOS) {
      return MockDataService.updateAnimal(animal);
    }
    final db = await database;
    return await db.update(
      'animals',
      animal.toMap(),
      where: 'id = ?',
      whereArgs: [animal.id],
    );
  }

  static Future<int> deleteAnimal(int id) async {
    if (Platform.isLinux || Platform.isWindows || Platform.isMacOS) {
      return MockDataService.deleteAnimal(id);
    }
    final db = await database;
    return await db.delete('animals', where: 'id = ?', whereArgs: [id]);
  }

  static Future<List<MarcaModel>> getMarcas() async {
    if (Platform.isLinux || Platform.isWindows || Platform.isMacOS) {
      return MockDataService.getMarcas();
    }
    final db = await database;
    final List<Map<String, dynamic>> maps = await db.query('marcas');
    return List.generate(maps.length, (i) => MarcaModel.fromMap(maps[i]));
  }

  static Future<int> insertMarca(MarcaModel marca) async {
    if (Platform.isLinux || Platform.isWindows || Platform.isMacOS) {
      return MockDataService.insertMarca(marca);
    }
    final db = await database;
    return await db.insert('marcas', marca.toMap());
  }

  static Future<int> updateMarca(MarcaModel marca) async {
    if (Platform.isLinux || Platform.isWindows || Platform.isMacOS) {
      return MockDataService.updateMarca(marca);
    }
    final db = await database;
    return await db.update(
      'marcas',
      marca.toMap(),
      where: 'id = ?',
      whereArgs: [marca.id],
    );
  }

  static Future<int> deleteMarca(int id) async {
    if (Platform.isLinux || Platform.isWindows || Platform.isMacOS) {
      return MockDataService.deleteMarca(id);
    }
    final db = await database;
    return await db.delete('marcas', where: 'id = ?', whereArgs: [id]);
  }

  static Future<List<ProcedenciaModel>> getProcedencias() async {
    if (Platform.isLinux || Platform.isWindows || Platform.isMacOS) {
      return MockDataService.getProcedencias();
    }
    final db = await database;
    final List<Map<String, dynamic>> maps = await db.query('procedencias');
    return List.generate(maps.length, (i) => ProcedenciaModel.fromMap(maps[i]));
  }

  static Future<int> insertProcedencia(ProcedenciaModel procedencia) async {
    if (Platform.isLinux || Platform.isWindows || Platform.isMacOS) {
      return MockDataService.insertProcedencia(procedencia);
    }
    final db = await database;
    return await db.insert('procedencias', procedencia.toMap());
  }

  static Future<int> updateProcedencia(ProcedenciaModel procedencia) async {
    if (Platform.isLinux || Platform.isWindows || Platform.isMacOS) {
      return MockDataService.updateProcedencia(procedencia);
    }
    final db = await database;
    return await db.update(
      'procedencias',
      procedencia.toMap(),
      where: 'id = ?',
      whereArgs: [procedencia.id],
    );
  }

  static Future<int> deleteProcedencia(int id) async {
    if (Platform.isLinux || Platform.isWindows || Platform.isMacOS) {
      return MockDataService.deleteProcedencia(id);
    }
    final db = await database;
    return await db.delete('procedencias', where: 'id = ?', whereArgs: [id]);
  }

  static Future<UsuarioModel?> authenticateUser(
    String login,
    String senha,
  ) async {
    if (Platform.isLinux || Platform.isWindows || Platform.isMacOS) {
      return MockDataService.authenticateUser(login, senha);
    }
    final db = await database;
    final List<Map<String, dynamic>> maps = await db.query(
      'usuarios',
      where: 'login = ? AND senha = ? AND ativo = 1',
      whereArgs: [login, senha],
    );
    return maps.isNotEmpty ? UsuarioModel.fromMap(maps.first) : null;
  }

  static Future<List<UsuarioModel>> getUsuarios() async {
    if (Platform.isLinux || Platform.isWindows || Platform.isMacOS) {
      return MockDataService.getUsuarios();
    }
    final db = await database;
    final List<Map<String, dynamic>> maps = await db.query('usuarios');
    return List.generate(maps.length, (i) => UsuarioModel.fromMap(maps[i]));
  }

  static Future<int> insertUsuario(UsuarioModel usuario) async {
    if (Platform.isLinux || Platform.isWindows || Platform.isMacOS) {
      return MockDataService.insertUsuario(usuario);
    }
    final db = await database;
    return await db.insert('usuarios', usuario.toMap());
  }

  static Future<int> updateUsuario(UsuarioModel usuario) async {
    if (Platform.isLinux || Platform.isWindows || Platform.isMacOS) {
      return MockDataService.updateUsuario(usuario);
    }
    final db = await database;
    return await db.update(
      'usuarios',
      usuario.toMap(),
      where: 'id = ?',
      whereArgs: [usuario.id],
    );
  }

  static Future<List<PedidoModel>> getPedidos() async {
    if (Platform.isLinux || Platform.isWindows || Platform.isMacOS) {
      return MockDataService.getPedidos();
    }
    final db = await database;
    final List<Map<String, dynamic>> maps = await db.query('pedidos');
    return List.generate(maps.length, (i) => PedidoModel.fromMap(maps[i]));
  }

  static Future<int> insertPedido(PedidoModel pedido) async {
    if (Platform.isLinux || Platform.isWindows || Platform.isMacOS) {
      return MockDataService.insertPedido(pedido);
    }
    final db = await database;
    return await db.insert('pedidos', pedido.toMap());
  }

  static Future<int> updatePedido(PedidoModel pedido) async {
    if (Platform.isLinux || Platform.isWindows || Platform.isMacOS) {
      return MockDataService.updatePedido(pedido);
    }
    final db = await database;
    return await db.update(
      'pedidos',
      pedido.toMap(),
      where: 'id = ?',
      whereArgs: [pedido.id],
    );
  }

  static Future<List<PedidoItemModel>> getPedidoItems(int pedidoId) async {
    if (Platform.isLinux || Platform.isWindows || Platform.isMacOS) {
      return MockDataService.getPedidoItems(pedidoId);
    }
    final db = await database;
    final List<Map<String, dynamic>> maps = await db.query(
      'pedido_items',
      where: 'pedido_id = ?',
      whereArgs: [pedidoId],
      orderBy: 'numero_item',
    );
    return List.generate(maps.length, (i) => PedidoItemModel.fromMap(maps[i]));
  }

  static Future<int> insertPedidoItem(PedidoItemModel item) async {
    if (Platform.isLinux || Platform.isWindows || Platform.isMacOS) {
      return MockDataService.insertPedidoItem(item);
    }
    final db = await database;
    return await db.insert('pedido_items', item.toMap());
  }

  static Future<int> updatePedidoTotals(int pedidoId) async {
    if (Platform.isLinux || Platform.isWindows || Platform.isMacOS) {
      return MockDataService.updatePedidoTotals(pedidoId);
    }
    final db = await database;

    final result = await db.rawQuery(
      '''
      SELECT 
        COUNT(*) as quantidade,
        SUM(peso) as peso_total,
        AVG(peso) as peso_medio
      FROM pedido_items 
      WHERE pedido_id = ?
    ''',
      [pedidoId],
    );

    if (result.isNotEmpty) {
      final data = result.first;
      return await db.update(
        'pedidos',
        {
          'quantidade_gado': data['quantidade'],
          'peso_total': data['peso_total'] ?? 0.0,
          'peso_medio': data['peso_medio'] ?? 0.0,
        },
        where: 'id = ?',
        whereArgs: [pedidoId],
      );
    }
    return 0;
  }
}
