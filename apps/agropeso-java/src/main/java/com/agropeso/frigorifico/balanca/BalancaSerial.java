package com.agropeso.frigorifico.balanca;

import gnu.io.*;
import java.io.*;
import java.util.Enumeration;
import java.util.TooManyListenersException;

/**
 * Gerenciador de comunicação serial com balança
 */
public class BalancaSerial implements SerialPortEventListener {
    
    private SerialPort serialPort;
    private InputStream inputStream;
    private OutputStream outputStream;
    private BufferedReader bufferedReader;
    
    private String portaSerial = "COM1";
    private int baudRate = 9600;
    private int dataBits = SerialPort.DATABITS_8;
    private int stopBits = SerialPort.STOPBITS_1;
    private int parity = SerialPort.PARITY_NONE;
    
    private boolean conectado = false;
    private BalancaListener listener;
    
    public interface BalancaListener {
        void onPesoRecebido(double peso);
        void onErroLeitura(String erro);
        void onDesconectado();
    }
    
    /**
     * Conecta com a balança
     */
    public boolean conectar() {
        try {
            // Buscar porta serial
            CommPortIdentifier portId = CommPortIdentifier.getPortIdentifier(portaSerial);
            
            if (portId.isCurrentlyOwned()) {
                System.err.println("Porta " + portaSerial + " está em uso");
                return false;
            }
            
            // Abrir porta
            CommPort commPort = portId.open(this.getClass().getName(), 2000);
            
            if (commPort instanceof SerialPort) {
                serialPort = (SerialPort) commPort;
                
                // Configurar parâmetros
                serialPort.setSerialPortParams(baudRate, dataBits, stopBits, parity);
                
                // Configurar streams
                inputStream = serialPort.getInputStream();
                outputStream = serialPort.getOutputStream();
                bufferedReader = new BufferedReader(new InputStreamReader(inputStream));
                
                // Configurar listener de eventos
                serialPort.addEventListener(this);
                serialPort.notifyOnDataAvailable(true);
                
                conectado = true;
                System.out.println("Conectado à balança na porta " + portaSerial);
                return true;
                
            } else {
                System.err.println("Porta " + portaSerial + " não é uma porta serial");
                return false;
            }
            
        } catch (Exception e) {
            System.err.println("Erro ao conectar com balança: " + e.getMessage());
            return false;
        }
    }
    
    /**
     * Desconecta da balança
     */
    public void desconectar() {
        if (conectado && serialPort != null) {
            try {
                if (inputStream != null) inputStream.close();
                if (outputStream != null) outputStream.close();
                if (bufferedReader != null) bufferedReader.close();
                
                serialPort.removeEventListener();
                serialPort.close();
                
                conectado = false;
                System.out.println("Desconectado da balança");
                
                if (listener != null) {
                    listener.onDesconectado();
                }
                
            } catch (IOException e) {
                System.err.println("Erro ao desconectar: " + e.getMessage());
            }
        }
    }
    
    /**
     * Solicita peso da balança
     */
    public void solicitarPeso() {
        if (conectado && outputStream != null) {
            try {
                // Comando padrão para solicitar peso (pode variar conforme balança)
                outputStream.write("P\r\n".getBytes());
                outputStream.flush();
            } catch (IOException e) {
                System.err.println("Erro ao solicitar peso: " + e.getMessage());
                if (listener != null) {
                    listener.onErroLeitura("Erro ao solicitar peso");
                }
            }
        }
    }
    
    /**
     * Lista portas seriais disponíveis
     */
    public static String[] getPortasDisponiveis() {
        java.util.List<String> portas = new java.util.ArrayList<>();

        @SuppressWarnings("unchecked\")\n        Enumeration<CommPortIdentifier> portEnum = CommPortIdentifier.getPortIdentifiers();\n        \n        while (portEnum.hasMoreElements()) {\n            CommPortIdentifier portId = portEnum.nextElement();\n            if (portId.getPortType() == CommPortIdentifier.PORT_SERIAL) {\n                portas.add(portId.getName());\n            }\n        }\n        \n        return portas.toArray(new String[0]);\n    }\n    \n    @Override\n    public void serialEvent(SerialPortEvent event) {\n        if (event.getEventType() == SerialPortEvent.DATA_AVAILABLE) {\n            try {\n                if (bufferedReader.ready()) {\n                    String linha = bufferedReader.readLine();\n                    if (linha != null && !linha.trim().isEmpty()) {\n                        processarDadosBalanca(linha.trim());\n                    }\n                }\n            } catch (IOException e) {\n                System.err.println(\"Erro ao ler dados da balança: \" + e.getMessage());\n                if (listener != null) {\n                    listener.onErroLeitura(\"Erro ao ler dados\");\n                }\n            }\n        }\n    }\n    \n    /**\n     * Processa dados recebidos da balança\n     */\n    private void processarDadosBalanca(String dados) {\n        try {\n            // Remover caracteres não numéricos exceto ponto e vírgula\n            String pesoStr = dados.replaceAll(\"[^0-9.,]\", \"\");\n            pesoStr = pesoStr.replace(\",\", \".\"); // Padronizar decimal\n            \n            if (!pesoStr.isEmpty()) {\n                double peso = Double.parseDouble(pesoStr);\n                \n                if (listener != null) {\n                    listener.onPesoRecebido(peso);\n                }\n            }\n            \n        } catch (NumberFormatException e) {\n            System.err.println(\"Erro ao converter peso: \" + dados);\n            if (listener != null) {\n                listener.onErroLeitura(\"Formato de peso inválido: \" + dados);\n            }\n        }\n    }\n    \n    // Getters e Setters\n    public String getPortaSerial() { return portaSerial; }\n    public void setPortaSerial(String portaSerial) { this.portaSerial = portaSerial; }\n    \n    public int getBaudRate() { return baudRate; }\n    public void setBaudRate(int baudRate) { this.baudRate = baudRate; }\n    \n    public boolean isConectado() { return conectado; }\n    \n    public void setListener(BalancaListener listener) { this.listener = listener; }\n}"
