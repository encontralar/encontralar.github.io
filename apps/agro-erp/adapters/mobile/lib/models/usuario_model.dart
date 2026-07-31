class UsuarioModel {
  final int? id;
  final String login;
  final String senha;
  final String nome;
  final String? email;
  final bool ativo;
  final DateTime? dataCriacao;

  UsuarioModel({
    this.id,
    required this.login,
    required this.senha,
    required this.nome,
    this.email,
    this.ativo = true,
    this.dataCriacao,
  });

  Map<String, dynamic> toMap() {
    return {
      'id': id,
      'login': login,
      'senha': senha,
      'nome': nome,
      'email': email,
      'ativo': ativo ? 1 : 0,
      'data_criacao': dataCriacao?.millisecondsSinceEpoch,
    };
  }

  factory UsuarioModel.fromMap(Map<String, dynamic> map) {
    return UsuarioModel(
      id: map['id'],
      login: map['login'] ?? '',
      senha: map['senha'] ?? '',
      nome: map['nome'] ?? '',
      email: map['email'],
      ativo: map['ativo'] == 1,
      dataCriacao: map['data_criacao'] != null
          ? DateTime.fromMillisecondsSinceEpoch(map['data_criacao'])
          : null,
    );
  }

  UsuarioModel copyWith({
    int? id,
    String? login,
    String? senha,
    String? nome,
    String? email,
    bool? ativo,
    DateTime? dataCriacao,
  }) {
    return UsuarioModel(
      id: id ?? this.id,
      login: login ?? this.login,
      senha: senha ?? this.senha,
      nome: nome ?? this.nome,
      email: email ?? this.email,
      ativo: ativo ?? this.ativo,
      dataCriacao: dataCriacao ?? this.dataCriacao,
    );
  }

  @override
  String toString() {
    return 'UsuarioModel(id: $id, login: $login, nome: $nome, email: $email, ativo: $ativo)';
  }

  @override
  bool operator ==(Object other) {
    if (identical(this, other)) return true;
    return other is UsuarioModel &&
        other.id == id &&
        other.login == login &&
        other.nome == nome &&
        other.email == email &&
        other.ativo == ativo;
  }

  @override
  int get hashCode {
    return id.hashCode ^
        login.hashCode ^
        nome.hashCode ^
        email.hashCode ^
        ativo.hashCode;
  }
}