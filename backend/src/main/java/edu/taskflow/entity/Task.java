package edu.taskflow.entity;

import edu.taskflow.enums.*;
import jakarta.persistence.*;
import java.time.*;

@Entity
public class Task {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    public Long id;
    @Column(nullable = false, length = 160)
    public String title;
    @Column(length = 2000)
    public String description;
    @Enumerated(EnumType.STRING) @Column(nullable = false)
    public Status status;
    @Enumerated(EnumType.STRING) @Column(nullable = false)
    public Priority priority;
    @ManyToOne(fetch = FetchType.LAZY)
    public Project project;
    public LocalDate dueDate;
    @Column(nullable = false, updatable = false)
    public Instant createdAt = Instant.now();
    @Column(nullable = false)
    public Instant updatedAt = Instant.now();

    @PreUpdate
    void touch() {
        updatedAt = Instant.now();
    }
}
