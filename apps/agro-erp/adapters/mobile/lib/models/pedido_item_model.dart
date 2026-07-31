class PedidoItemModel {
  final int? id;
  final int pedidoId;
  final int numeroItem;
  final String tipoCorte;
  final double peso;
  final DateTime dataPesagem;
  final String sexo;

  PedidoItemModel({
    this.id,
    required this.pedidoId,
    required this.numeroItem,
    required this.tipoCorte,
    required this.peso,
    required this.dataPesagem,
    required this.sexo,
  });

  Map<String, dynamic> toMap() {
    return {
      'id': id,
      'pedido_id': pedidoId,
      'numero_item': numeroItem,
      'tipo_corte': tipoCorte,
      'peso': peso,
      'data_pesagem': dataPesagem.millisecondsSinceEpoch,
      'sexo': sexo,
    };
  }

  factory PedidoItemModel.fromMap(Map<String, dynamic> map) {
    return PedidoItemModel(
      id: map['id'],
      pedidoId: map['pedido_id'] ?? 0,
      numeroItem: map['numero_item'] ?? 0,
      tipoCorte: map['tipo_corte'] ?? '',
      peso: map['peso']?.toDouble() ?? 0.0,
      dataPesagem: DateTime.fromMillisecondsSinceEpoch(map['data_pesagem']),
      sexo: map['sexo'] ?? '',
    );
  }

  PedidoItemModel copyWith({
    int? id,
    int? pedidoId,
    int? numeroItem,
    String? tipoCorte,
    double? peso,
    DateTime? dataPesagem,
    String? sexo,
  }) {
    return PedidoItemModel(
      id: id ?? this.id,
      pedidoId: pedidoId ?? this.pedidoId,
      numeroItem: numeroItem ?? this.numeroItem,
      tipoCorte: tipoCorte ?? this.tipoCorte,
      peso: peso ?? this.peso,
      dataPesagem: dataPesagem ?? this.dataPesagem,
      sexo: sexo ?? this.sexo,
    );
  }

  @override
  String toString() {
    return 'PedidoItemModel(id: $id, numeroItem: $numeroItem, tipoCorte: $tipoCorte, peso: $peso)';
  }

  @override
  bool operator ==(Object other) {
    if (identical(this, other)) return true;
    return other is PedidoItemModel &&
        other.id == id &&
        other.pedidoId == pedidoId &&
        other.numeroItem == numeroItem;
  }

  @override
  int get hashCode => id.hashCode ^ pedidoId.hashCode ^ numeroItem.hashCode;
}