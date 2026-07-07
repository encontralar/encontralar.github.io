import 'dart:convert';
import 'package:flutter_secure_storage/flutter_secure_storage.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'package:crypto/crypto.dart';

class SecurityService {
  static const String _credentialsKey = 'secure_credentials';
  static const String _loginAttemptsKey = 'login_attempts';
  static const String _lastAttemptKey = 'last_attempt_time';
  static const String _lockoutTimeKey = 'lockout_time';
  static const String _accessLogsKey = 'access_logs';
  static const String _deviceFingerprintKey = 'device_fingerprint';
  static const String _trustedDevicesKey = 'trusted_devices';

  static const int _maxLoginAttempts = 5;
  static const Duration _lockoutDuration = Duration(minutes: 15);
  static const int _maxAccessLogs = 100;

  final FlutterSecureStorage _secureStorage = const FlutterSecureStorage();

  SecurityService();

  String _generateDeviceFingerprint() {
    // Simple device fingerprint based on current time and random data
    // In production, this should include more device-specific information
    final timestamp = DateTime.now().millisecondsSinceEpoch.toString();
    return sha256.convert(utf8.encode(timestamp)).toString();
  }

  Future<void> storeCredentials(String login, String password) async {
    try {
      final credentials = {
        'login': login,
        'password': password,
        'timestamp': DateTime.now().toIso8601String(),
      };

      final jsonString = jsonEncode(credentials);
      // Simple base64 encoding for now (in production, use proper encryption)
      final encoded = base64Encode(utf8.encode(jsonString));

      await _secureStorage.write(key: _credentialsKey, value: encoded);
    } catch (e) {
      throw Exception('Failed to store credentials securely: $e');
    }
  }

  Future<Map<String, String>?> getCredentials() async {
    try {
      final encoded = await _secureStorage.read(key: _credentialsKey);
      if (encoded == null) return null;

      final jsonString = utf8.decode(base64Decode(encoded));
      final credentials = jsonDecode(jsonString) as Map<String, dynamic>;

      return {
        'login': credentials['login'] as String,
        'password': credentials['password'] as String,
      };
    } catch (e) {
      // If decoding fails, clear the corrupted data
      await _secureStorage.delete(key: _credentialsKey);
      return null;
    }
  }

  Future<void> clearCredentials() async {
    await _secureStorage.delete(key: _credentialsKey);
  }

  Future<void> incrementLoginAttempts() async {
    final prefs = await SharedPreferences.getInstance();
    final currentAttempts = prefs.getInt(_loginAttemptsKey) ?? 0;
    final newAttempts = currentAttempts + 1;

    await prefs.setInt(_loginAttemptsKey, newAttempts);
    await prefs.setString(_lastAttemptKey, DateTime.now().toIso8601String());

    if (newAttempts >= _maxLoginAttempts) {
      await prefs.setString(
        _lockoutTimeKey,
        DateTime.now().add(_lockoutDuration).toIso8601String(),
      );
    }
  }

  Future<void> resetLoginAttempts() async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setInt(_loginAttemptsKey, 0);
    await prefs.remove(_lastAttemptKey);
    await prefs.remove(_lockoutTimeKey);
  }

  Future<Map<String, dynamic>> getSecurityStatus() async {
    final prefs = await SharedPreferences.getInstance();
    final attempts = prefs.getInt(_loginAttemptsKey) ?? 0;
    final lastAttemptStr = prefs.getString(_lastAttemptKey);
    final lockoutTimeStr = prefs.getString(_lockoutTimeKey);

    bool isLockedOut = false;
    Duration? remainingTime;

    if (lockoutTimeStr != null) {
      final lockoutTime = DateTime.parse(lockoutTimeStr);
      final now = DateTime.now();

      if (now.isBefore(lockoutTime)) {
        isLockedOut = true;
        remainingTime = lockoutTime.difference(now);
      } else {
        // Lockout expired, reset attempts
        await resetLoginAttempts();
      }
    }

    return {
      'loginAttempts': attempts,
      'maxAttempts': _maxLoginAttempts,
      'isLockedOut': isLockedOut,
      'remainingLockoutTime': remainingTime?.inMinutes,
      'lastAttempt': lastAttemptStr,
    };
  }

  Future<void> logAccess(
    String eventType,
    String description, {
    String? userId,
  }) async {
    final prefs = await SharedPreferences.getInstance();
    final logsJson = prefs.getString(_accessLogsKey);
    List<Map<String, dynamic>> logs = [];

    if (logsJson != null) {
      try {
        logs = List<Map<String, dynamic>>.from(jsonDecode(logsJson));
      } catch (e) {
        logs = [];
      }
    }

    final logEntry = {
      'timestamp': DateTime.now().toIso8601String(),
      'eventType': eventType,
      'description': description,
      'userId': userId,
      'deviceFingerprint': _generateDeviceFingerprint(),
    };

    logs.add(logEntry);

    // Keep only the most recent logs
    if (logs.length > _maxAccessLogs) {
      logs = logs.sublist(logs.length - _maxAccessLogs);
    }

    await prefs.setString(_accessLogsKey, jsonEncode(logs));
  }

  Future<List<Map<String, dynamic>>> getAccessLogs({int limit = 50}) async {
    final prefs = await SharedPreferences.getInstance();
    final logsJson = prefs.getString(_accessLogsKey);

    if (logsJson == null) return [];

    try {
      final logs = List<Map<String, dynamic>>.from(jsonDecode(logsJson));
      return logs.reversed.take(limit).toList();
    } catch (e) {
      return [];
    }
  }

  Future<void> clearAccessLogs() async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.remove(_accessLogsKey);
  }

  Future<bool> isBiometricEnabled() async {
    // Placeholder for biometric availability check
    // This should check if biometric authentication is available on the device
    // and if the user has enabled it in settings
    return false; // Return false until biometric implementation is complete
  }

  Future<bool> authenticateWithBiometrics() async {
    // Placeholder for biometric authentication
    // This should implement actual biometric authentication using local_auth package
    throw UnimplementedError('Biometric authentication not yet implemented');
  }

  Future<void> addTrustedDevice(String deviceId) async {
    final prefs = await SharedPreferences.getInstance();
    final trustedJson = prefs.getString(_trustedDevicesKey);
    List<String> trustedDevices = [];

    if (trustedJson != null) {
      try {
        trustedDevices = List<String>.from(jsonDecode(trustedJson));
      } catch (e) {
        trustedDevices = [];
      }
    }

    if (!trustedDevices.contains(deviceId)) {
      trustedDevices.add(deviceId);
      await prefs.setString(_trustedDevicesKey, jsonEncode(trustedDevices));
    }
  }

  Future<bool> isTrustedDevice(String deviceId) async {
    final prefs = await SharedPreferences.getInstance();
    final trustedJson = prefs.getString(_trustedDevicesKey);

    if (trustedJson == null) return false;

    try {
      final trustedDevices = List<String>.from(jsonDecode(trustedJson));
      return trustedDevices.contains(deviceId);
    } catch (e) {
      return false;
    }
  }

  Future<List<String>> getTrustedDevices() async {
    final prefs = await SharedPreferences.getInstance();
    final trustedJson = prefs.getString(_trustedDevicesKey);

    if (trustedJson == null) return [];

    try {
      return List<String>.from(jsonDecode(trustedJson));
    } catch (e) {
      return [];
    }
  }

  Future<void> removeTrustedDevice(String deviceId) async {
    final prefs = await SharedPreferences.getInstance();
    final trustedJson = prefs.getString(_trustedDevicesKey);

    if (trustedJson == null) return;

    try {
      final trustedDevices = List<String>.from(jsonDecode(trustedJson));
      trustedDevices.remove(deviceId);
      await prefs.setString(_trustedDevicesKey, jsonEncode(trustedDevices));
    } catch (e) {
      // Ignore errors when removing
    }
  }

  Future<void> clearAllSecurityData() async {
    final prefs = await SharedPreferences.getInstance();

    // Clear all security-related data
    await prefs.remove(_loginAttemptsKey);
    await prefs.remove(_lastAttemptKey);
    await prefs.remove(_lockoutTimeKey);
    await prefs.remove(_accessLogsKey);
    await prefs.remove(_deviceFingerprintKey);
    await prefs.remove(_trustedDevicesKey);

    // Clear secure storage
    await _secureStorage.deleteAll();
  }

  Future<Map<String, dynamic>> getSecurityReport() async {
    final status = await getSecurityStatus();
    final logs = await getAccessLogs(limit: 10);
    final trustedDevices = await getTrustedDevices();
    final biometricEnabled = await isBiometricEnabled();

    return {
      'securityStatus': status,
      'recentLogs': logs,
      'trustedDevicesCount': trustedDevices.length,
      'biometricEnabled': biometricEnabled,
      'credentialsStored': await getCredentials() != null,
      'generatedAt': DateTime.now().toIso8601String(),
    };
  }
}
