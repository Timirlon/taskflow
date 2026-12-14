package edu.taskflow.entity;

import jakarta.persistence.*;

@Entity
public class Account {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    public Long id;
    @Column(nullable = false, unique = true)
    public String username;
    @Column(nullable = false)
    public String passwordHash;
    public String fullName;
    public String email;
}
