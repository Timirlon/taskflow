package edu.taskflow.entity;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
public class Project {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    public Long id;
    @Column(nullable = false, length = 120)
    public String name;
    @Column(length = 2000)
    public String description;
    @Column(nullable = false, updatable = false)
    public Instant createdAt = Instant.now();
    public Long getId() {
        return id;
    }
}
