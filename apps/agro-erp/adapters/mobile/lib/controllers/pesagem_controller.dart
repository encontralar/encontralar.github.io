import 'package:flutter/foundation.dart';
import '../models/pedido_model.dart';
import '../models/pedido_item_model.dart';
import '../services/database_service.dart';
import '../services/serial_service.dart';

class PesagemController extends ChangeNotifier {
  final SerialService _serialService = SerialService();
  
  PedidoModel? _pedidoSelecionado;
  double _pesoAtual = 0.0;
  bool _balancaConectada = false;
  List<PedidoModel> _pedidos = [];
  List<PedidoItemModel> _itensAtual = [];

  PedidoModel? get pedidoSelecionado => _pedidoSelecionado;
  double get pesoAtual => _pesoAtual;
  bool get balancaConectada => _balancaConectada;
  List<PedidoModel> get pedidos => _pedidos;
  List<PedidoItemModel> get itensAtual => _itensAtual;

  PesagemController() {
    _initSerial();
    loadPedidos();
  }

  void _initSerial() {
    _serialService.weightStream?.listen((peso) {
      _pesoAtual = peso;
      notifyListeners();
    });
  }

  Future<void> loadPedidos() async {
    try {
      final pedidos = await DatabaseService.getPedidos();
      _pedidos = pedidos.where((p) => p.status == 'ABERTO').toList();
      notifyListeners();
    } catch (e) {
      rethrow;
    }
  }

  void selecionarPedido(PedidoModel? pedido) async {
    _pedidoSelecionado = pedido;
    if (pedido != null) {
      await _loadItensPedido(pedido.id!);
    } else {
      _itensAtual.clear();
    }
    notifyListeners();
  }

  Future<void> _loadItensPedido(int pedidoId) async {
    try {
      _itensAtual = await DatabaseService.getPedidoItems(pedidoId);
      notifyListeners();
    } catch (e) {
      rethrow;
    }
  }

  Future<void> registrarPesagem(String tipoCorte, String sexo) async {
    if (_pedidoSelecionado == null) {
      throw Exception('Nenhum pedido selecionado');
    }

    if (tipoCorte.trim().isEmpty) {
      throw Exception('Tipo de corte é obrigatório');
    }

    if (_pesoAtual <= 0) {
      throw Exception('Peso deve ser maior que zero');
    }

    try {
      final numeroItem = _itensAtual.length + 1;

      final item = PedidoItemModel(
        pedidoId: _pedidoSelecionado!.id!,
        numeroItem: numeroItem,
        tipoCorte: tipoCorte.trim(),
        peso: _pesoAtual,
        dataPesagem: DateTime.now(),
        sexo: sexo,
      );

      await DatabaseService.insertPedidoItem(item);
      await DatabaseService.updatePedidoTotals(_pedidoSelecionado!.id!);
      
      await _loadItensPedido(_pedidoSelecionado!.id!);
      await loadPedidos();
      
      _pesoAtual = 0.0;
      notifyListeners();
    } catch (e) {
      rethrow;
    }
  }

  Future<bool> conectarBalanca({
    required String porta,
    int baudRate = 9600,
    int dataBits = 8,
    int stopBits = 1,
  }) async {
    try {
      _serialService.configure(
        portName: porta,
        baudRate: baudRate,
        dataBits: dataBits,
        stopBits: stopBits,
      );

      _balancaConectada = await _serialService.connect();
      notifyListeners();
      return _balancaConectada;
    } catch (e) {
      _balancaConectada = false;
      notifyListeners();
      return false;
    }
  }

  Future<void> desconectarBalanca() async {
    try {
      await _serialService.disconnect();
      _balancaConectada = false;
      _pesoAtual = 0.0;
      notifyListeners();
    } catch (e) {
      rethrow;
    }
  }

  @override
  void dispose() {
    _serialService.dispose();
    super.dispose();
  }
}