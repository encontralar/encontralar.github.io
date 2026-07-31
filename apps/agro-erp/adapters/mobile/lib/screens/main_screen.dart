import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../models/usuario_model.dart';
import '../controllers/app_controller.dart';
import 'pesagem_screen.dart';
import 'lotes_screen.dart';
import 'cadastros_screen.dart';
import 'config_screen.dart';
import 'login_screen_agropeso.dart';

class MainScreen extends StatefulWidget {
  final UsuarioModel usuario;

  const MainScreen({super.key, required this.usuario});

  @override
  State<MainScreen> createState() => _MainScreenState();
}

class _MainScreenState extends State<MainScreen> {
  int _selectedIndex = 0;

  late final List<Widget> _screens;

  @override
  void initState() {
    super.initState();
    _screens = [
      const PesagemScreen(),
      const PedidosScreen(),
      const CadastrosScreen(),
      const ConfigScreen(),
    ];
  }

  void _onItemTapped(int index) {
    setState(() {
      _selectedIndex = index;
    });
  }

  void _logout() {
    Navigator.of(context).pushReplacement(
      MaterialPageRoute(builder: (context) => const LoginScreen()),
    );
  }

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider(
      create: (context) => AppController(),
      child: Scaffold(
        appBar: AppBar(
          title: const Text('AgroPeso'),
          automaticallyImplyLeading: false,
          actions: [
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 16.0),
              child: Row(
                children: [
                  const Icon(Icons.person),
                  const SizedBox(width: 8),
                  Text(widget.usuario.nome),
                  const SizedBox(width: 16),
                  IconButton(
                    icon: const Icon(Icons.monitor_weight),
                    onPressed: () => _onItemTapped(0),
                    tooltip: 'Pesagem',
                  ),
                  IconButton(
                    icon: const Icon(Icons.inventory_2),
                    onPressed: () => _onItemTapped(1),
                    tooltip: 'Lotes',
                  ),
                  IconButton(
                    icon: const Icon(Icons.dataset),
                    onPressed: () => _onItemTapped(2),
                    tooltip: 'Cadastros',
                  ),
                  IconButton(
                    icon: const Icon(Icons.settings),
                    onPressed: () => _onItemTapped(3),
                    tooltip: 'Config',
                  ),
                  const SizedBox(width: 16),
                  IconButton(
                    icon: const Icon(Icons.logout),
                    onPressed: _logout,
                    tooltip: 'Sair',
                  ),
                ],
              ),
            ),
          ],
        ),
        body: IndexedStack(index: _selectedIndex, children: _screens),
      ),
    );
  }
}
