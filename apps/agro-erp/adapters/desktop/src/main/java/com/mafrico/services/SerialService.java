package com.mafrico.services;

import gnu.io.CommPortIdentifier;
import gnu.io.SerialPort;
import gnu.io.SerialPortEvent;
import gnu.io.SerialPortEventListener;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.util.Enumeration;
import java.util.logging.Level;
import java.util.logging.Logger;

/**
 * Serviço para comunicação serial com dispositivos externos, como balanças.
 */
public class SerialService implements SerialPortEventListener {
    private static final Logger logger = Logger.getLogger(SerialService.class.getName());
    private SerialPort serialPort;
    private InputStream inputStream;
    private OutputStream outputStream;
    private String pesoCapturado = "";

    public void conectar() throws Exception {
        String porta = ConfigService.getSerialPort();
        int baudRate = ConfigService.getSerialBaudrate();
        conectar(porta, baudRate);
    }

    public void conectar(String porta, int baudRate) throws Exception {
        logger.info("Conectando à porta serial: " + porta + " com baudrate: " + baudRate);
        CommPortIdentifier portId = CommPortIdentifier.getPortIdentifier(porta);
        serialPort = (SerialPort) portId.open("MafricoSerial", 2000);
        serialPort.setSerialPortParams(baudRate, SerialPort.DATABITS_8, SerialPort.STOPBITS_1, SerialPort.PARITY_NONE);
        inputStream = serialPort.getInputStream();
        outputStream = serialPort.getOutputStream();
        serialPort.addEventListener(this);
        serialPort.notifyOnDataAvailable(true);
        logger.info("Conectado à porta serial com sucesso.");
    }

    public void desconectar() throws IOException {
        if (serialPort != null) {
            serialPort.removeEventListener();
            serialPort.close();
        }
    }

    public String getPesoCapturado() {
        return pesoCapturado;
    }

    @Override
    public void serialEvent(SerialPortEvent event) {
        if (event.getEventType() == SerialPortEvent.DATA_AVAILABLE) {
            try {
                byte[] buffer = new byte[1024];
                int len = inputStream.read(buffer);
                String data = new String(buffer, 0, len);
                // Processar dados (exemplo: assumir que o peso vem como "PESO: 123.45")
                if (data.contains("PESO:")) {
                    pesoCapturado = data.split(":")[1].trim();
                }
            } catch (IOException e) {
                e.printStackTrace();
            }
        }
    }
}