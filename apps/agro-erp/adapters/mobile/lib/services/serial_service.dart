import 'dart:async';
import 'dart:typed_data';
import 'package:flutter_libserialport/flutter_libserialport.dart';

class SerialService {
  SerialPort? _port;
  SerialPortReader? _reader;
  StreamController<double>? _weightController;
  Stream<double>? _weightStream;

  String? _portName;
  int _baudRate = 9600;
  int _dataBits = 8;
  int _stopBits = 1;
  int _parity = 0; // 0=none, 1=odd, 2=even

  bool get isConnected => _port?.isOpen ?? false;
  Stream<double>? get weightStream => _weightStream;

  static List<String> getAvailablePorts() {
    return SerialPort.availablePorts;
  }

  void configure({
    required String portName,
    int baudRate = 9600,
    int dataBits = 8,
    int stopBits = 1,
    int parity = 0,
  }) {
    _portName = portName;
    _baudRate = baudRate;
    _dataBits = dataBits;
    _stopBits = stopBits;
    _parity = parity;
  }

  Future<bool> connect() async {
    try {
      if (_portName == null) return false;

      _port = SerialPort(_portName!);
      
      final config = SerialPortConfig();
      config.baudRate = _baudRate;
      config.bits = _dataBits;
      config.stopBits = _stopBits;
      config.parity = _parity;
      
      _port!.config = config;

      if (!_port!.openReadWrite()) {
        return false;
      }

      _weightController = StreamController<double>.broadcast();
      _weightStream = _weightController!.stream;

      _reader = SerialPortReader(_port!);
      _reader!.stream.listen(_onDataReceived);

      return true;
    } catch (e) {
      return false;
    }
  }

  void _onDataReceived(Uint8List data) {
    try {
      String dataString = String.fromCharCodes(data).trim();
      
      final weight = _parseWeight(dataString);
      if (weight != null) {
        _weightController?.add(weight);
      }
    } catch (e) {
      // Handle parsing errors silently
    }
  }

  double? _parseWeight(String data) {
    try {
      final regex = RegExp(r'([+-]?\d+\.?\d*)');
      final match = regex.firstMatch(data);
      
      if (match != null) {
        return double.parse(match.group(1)!);
      }
      
      return null;
    } catch (e) {
      return null;
    }
  }

  Future<void> disconnect() async {
    try {
      _reader?.close();
      _reader = null;
      
      _port?.close();
      _port = null;
      
      await _weightController?.close();
      _weightController = null;
      _weightStream = null;
    } catch (e) {
      // Handle disconnect errors silently
    }
  }

  Future<bool> testConnection() async {
    if (!isConnected) return false;
    
    try {
      final data = Uint8List.fromList('TEST\r\n'.codeUnits);
      return _port!.write(data) > 0;
    } catch (e) {
      return false;
    }
  }

  void sendCommand(String command) {
    if (isConnected) {
      try {
        final data = Uint8List.fromList('$command\r\n'.codeUnits);
        _port!.write(data);
      } catch (e) {
        // Handle command send errors silently
      }
    }
  }

  void dispose() {
    disconnect();
  }
}