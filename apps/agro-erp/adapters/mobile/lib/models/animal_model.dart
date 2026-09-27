class AnimalModel {
  final int? id;
  final String codigo;
  final String nome;

  AnimalModel({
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

  factory AnimalModel.fromMap(Map<String, dynamic> map) {
    return AnimalModel(
      id: map['id'],
      codigo: map['codigo'] ?? '',
      nome: map['nome'] ?? '',
    );
  }

  AnimalModel copyWith({
    int? id,
    String? codigo,
    String? nome,
  }) {
    return AnimalModel(
      id: id ?? this.id,
      codigo: codigo ?? this.codigo,
      nome: nome ?? this.nome,
    );
  }

  @override
  String toString() => 'AnimalModel(id: $id, codigo: $codigo, nome: $nome)';

  @override
  bool operator ==(Object other) {
    if (identical(this, other)) return true;
    return other is AnimalModel &&
        other.id == id &&
        other.codigo == codigo &&
        other.nome == nome;
  }

  @override
  int get hashCode => id.hashCode ^ codigo.hashCode ^ nome.hashCode;
}