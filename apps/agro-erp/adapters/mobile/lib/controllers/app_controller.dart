import 'package:flutter/foundation.dart';
import '../models/pedido_model.dart';
import '../services/database_service.dart';

class AppController extends ChangeNotifier {
  List<PedidoModel> _pedidos = [];
  
  List<PedidoModel> get pedidos => _pedidos;
  List<PedidoModel> get pedidosAbertos => _pedidos.where((p) => p.status == 'ABERTO').toList();

  Future<void> loadPedidos() async {
    try {
      _pedidos = await DatabaseService.getPedidos();
      notifyListeners();
    } catch (e) {
      rethrow;
    }
  }

  Future<void> addPedido(PedidoModel pedido) async {
    try {
      final id = await DatabaseService.insertPedido(pedido);
      final newPedido = pedido.copyWith(id: id);
      _pedidos.add(newPedido);
      notifyListeners();
    } catch (e) {
      rethrow;
    }
  }

  Future<void> updatePedido(PedidoModel pedido) async {
    try {
      await DatabaseService.updatePedido(pedido);
      final index = _pedidos.indexWhere((p) => p.id == pedido.id);
      if (index >= 0) {
        _pedidos[index] = pedido;
        notifyListeners();
      }
    } catch (e) {
      rethrow;
    }
  }

  Future<void> updatePedidoTotals(int pedidoId) async {
    try {
      await DatabaseService.updatePedidoTotals(pedidoId);
      await loadPedidos(); // Recarrega os pedidos para pegar os totais atualizados
    } catch (e) {
      rethrow;
    }
  }
}