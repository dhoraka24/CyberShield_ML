package com.defense.cyberdefensesystem.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import java.time.LocalDateTime;

@Entity
@Table(name = "network_events")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class NetworkEvent {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long eventId;

    private Long userId;
    private String sourceIp;
    private String actionType;
    private Long dataTransferSize;
    private LocalDateTime timestamp;
}
