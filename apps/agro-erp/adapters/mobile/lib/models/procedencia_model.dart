class ProcedenciaModel {
  final int? id;
  final String codigo;
  final String nome;

  ProcedenciaModel({
    this.id,
    required this.codigo,
    required this.nome,
  });

  Map<String, dynamic> toMap() {
    return {
      'id': id,
      'codigo': codigo,
      'nome': nome,
    };
  }

  factory ProcedenciaModel.fromMap(Map<String, dynamic> map) {
    return ProcedenciaModel(
      id: map['id'],
      codigo: map['codigo'] ?? '',
      nome: map['nome'] ?? '',
    );
  }

  ProcedenciaModel copyWith({
    int? id,
    String? codigo,
    String? nome,
  }) {
    return ProcedenciaModel(
      id: id ?? this.id,
      codigo: codigo ?? this.codigo,
      nome: nome ?? this.nome,
    );
  }

  @override
  String toString() => 'ProcedenciaModel(id: $id, codigo: $codigo, nome: $nome)';

  @override
  bool operator ==(Object other) {
    if (identical(this, other)) return true;
    return other is ProcedenciaModel &&
        other.id == id &&
        other.codigo == codigo &&
        other.nome == nome;
  }

  @override
  int get hashCode => id.hashCode ^ codigo.hashCode ^ nome.hashCode;
}