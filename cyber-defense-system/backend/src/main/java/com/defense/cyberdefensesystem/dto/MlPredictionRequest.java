package com.defense.cyberdefensesystem.dto;

public class MlPredictionRequest {
    private int login_hour;
    private double data_transfer_mb;
    private int failed_login_attempts;
    private int unknown_ip;
    private int sensitive_file_access;
    private double packet_size;
    private double connection_duration;

    public int getLogin_hour() {
        return login_hour;
    }

    public void setLogin_hour(int login_hour) {
        this.login_hour = login_hour;
    }

    public double getData_transfer_mb() {
        return data_transfer_mb;
    }

    public void setData_transfer_mb(double data_transfer_mb) {
        this.data_transfer_mb = data_transfer_mb;
    }

    public int getFailed_login_attempts() {
        return failed_login_attempts;
    }

    public void setFailed_login_attempts(int failed_login_attempts) {
        this.failed_login_attempts = failed_login_attempts;
    }

    public int getUnknown_ip() {
        return unknown_ip;
    }

    public void setUnknown_ip(int unknown_ip) {
        this.unknown_ip = unknown_ip;
    }

    public int getSensitive_file_access() {
        return sensitive_file_access;
    }

    public void setSensitive_file_access(int sensitive_file_access) {
        this.sensitive_file_access = sensitive_file_access;
    }

    public double getPacket_size() {
        return packet_size;
    }

    public void setPacket_size(double packet_size) {
        this.packet_size = packet_size;
    }

    public double getConnection_duration() {
        return connection_duration;
    }

    public void setConnection_duration(double connection_duration) {
        this.connection_duration = connection_duration;
    }
}
