class PedidoModel {
  final int? id;
  final String codigo;
  final int marcaId;
  final int procedenciaId;
  final int animalId;
  final DateTime dataProducao;
  final DateTime? dataSaida;
  final String lote;
  final double pesoTotal;
  final double pesoMedio;
  final int quantidadeGado;
  final String status;

  PedidoModel({
    this.id,
    required this.codigo,
    required this.marcaId,
    required this.procedenciaId,
    required this.animalId,
    required this.dataProducao,
    this.dataSaida,
    required this.lote,
    this.pesoTotal = 0.0,
    this.pesoMedio = 0.0,
    this.quantidadeGado = 0,
    this.status = 'ABERTO',
  });

  Map<String, dynamic> toMap() {
    return {
      'id': id,
      'codigo': codigo,
      'marca_id': marcaId,
      'procedencia_id': procedenciaId,
      'animal_id': animalId,
      'data_producao': dataProducao.millisecondsSinceEpoch,
      'data_saida': dataSaida?.millisecondsSinceEpoch,
      'lote': lote,
      'peso_total': pesoTotal,
      'peso_medio': pesoMedio,
      'quantidade_gado': quantidadeGado,
      'status': status,
    };
  }

  factory PedidoModel.fromMap(Map<String, dynamic> map) {
    return PedidoModel(
      id: map['id'],
      codigo: map['codigo'] ?? '',
      marcaId: map['marca_id'] ?? 0,
      procedenciaId: map['procedencia_id'] ?? 0,
      animalId: map['animal_id'] ?? 0,
      dataProducao: DateTime.fromMillisecondsSinceEpoch(map['data_producao']),
      dataSaida: map['data_saida'] != null
          ? DateTime.fromMillisecondsSinceEpoch(map['data_saida'])
          : null,
      lote: map['lote'] ?? '',
      pesoTotal: map['peso_total']?.toDouble() ?? 0.0,
      pesoMedio: map['peso_medio']?.toDouble() ?? 0.0,
      quantidadeGado: map['quantidade_gado'] ?? 0,
      status: map['status'] ?? 'ABERTO',
    );
  }

  PedidoModel copyWith({
    int? id,
    String? codigo,
    int? marcaId,
    int? procedenciaId,
    int? animalId,
    DateTime? dataProducao,
    DateTime? dataSaida,
    String? lote,
    double? pesoTotal,
    double? pesoMedio,
    int? quantidadeGado,
    String? status,
  }) {
    return PedidoModel(
      id: id ?? this.id,
      codigo: codigo ?? this.codigo,
      marcaId: marcaId ?? this.marcaId,
      procedenciaId: procedenciaId ?? this.procedenciaId,
      animalId: animalId ?? this.animalId,
      dataProducao: dataProducao ?? this.dataProducao,
      dataSaida: dataSaida ?? this.dataSaida,
      lote: lote ?? this.lote,
      pesoTotal: pesoTotal ?? this.pesoTotal,
      pesoMedio: pesoMedio ?? this.pesoMedio,
      quantidadeGado: quantidadeGado ?? this.quantidadeGado,
      status: status ?? this.status,
    );
  }

  @override
  String toString() {
    return 'PedidoModel(id: $id, codigo: $codigo, lote: $lote, status: $status)';
  }

  @override
  bool operator ==(Object other) {
    if (identical(this, other)) return true;
    return other is PedidoModel &&
        other.id == id &&
        other.codigo == codigo &&
        other.lote == lote;
  }

  @override
  int get hashCode => id.hashCode ^ codigo.hashCode ^ lote.hashCode;
}