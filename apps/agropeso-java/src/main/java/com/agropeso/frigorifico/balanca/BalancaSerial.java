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
        
        @SuppressWarnings("unchecked")
        Enumeration<CommPortIdentifier> portEnum = CommPortIdentifier.getPortIdentifiers();
        
        while (portEnum.hasMoreElements()) {
            CommPortIdentifier portId = portEnum.nextElement();
            if (portId.getPortType() == CommPortIdentifier.PORT_SERIAL) {
                portas.add(portId.getName());
            }
        }
        
        return portas.toArray(new String[0]);
    }
    
    @Override
    public void serialEvent(SerialPortEvent event) {
        if (event.getEventType() == SerialPortEvent.DATA_AVAILABLE) {
            try {
                if (bufferedReader.ready()) {
                    String linha = bufferedReader.readLine();
                    if (linha != null && !linha.trim().isEmpty()) {
                        processarDadosBalanca(linha.trim());
                    }
                }
            } catch (IOException e) {
                System.err.println("Erro ao ler dados da balança: " + e.getMessage());
                if (listener != null) {
                    listener.onErroLeitura("Erro ao ler dados");
                }
            }
        }
    }
    
    /**
     * Processa dados recebidos da balança
     */
    private void processarDadosBalanca(String dados) {
        try {
            // Remover caracteres não numéricos exceto ponto e vírgula
            String pesoStr = dados.replaceAll("[^0-9.,]", "");
            pesoStr = pesoStr.replace(",", "."); // Padronizar decimal
            
            if (!pesoStr.isEmpty()) {
                double peso = Double.parseDouble(pesoStr);
                
                if (listener != null) {
                    listener.onPesoRecebido(peso);
                }
            }
            
        } catch (NumberFormatException e) {
            System.err.println("Erro ao converter peso: " + dados);
            if (listener != null) {
                listener.onErroLeitura("Formato de peso inválido: " + dados);
            }
        }
    }
    
    // Getters e Setters
    public String getPortaSerial() { return portaSerial; }
    public void setPortaSerial(String portaSerial) { this.portaSerial = portaSerial; }
    
    public int getBaudRate() { return baudRate; }
    public void setBaudRate(int baudRate) { this.baudRate = baudRate; }
    
    public boolean isConectado() { return conectado; }
    
    public void setListener(BalancaListener listener) { this.listener = listener; }
}
