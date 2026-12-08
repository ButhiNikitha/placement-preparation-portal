package com.placement.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "users")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(name = "full_name", nullable = false)
    private String fullName;

    @Column(nullable = false, unique = true)
    private String email;

    @Column(nullable = false)
    private String password;

    @Column(nullable = false)
    private String role = "STUDENT";

    // Default constructor
    public User() {
    }

    // Constructor
    public User(
            String fullName,
            String email,
            String password) {

        this.fullName = fullName;
        this.email = email;
        this.password = password;
        this.role = "STUDENT";
    }

    // Get ID
    public Integer getId() {
        return id;
    }

    // Set ID
    public void setId(Integer id) {
        this.id = id;
    }

    // Get Full Name
    public String getFullName() {
        return fullName;
    }

    // Set Full Name
    public void setFullName(String fullName) {
        this.fullName = fullName;
    }

    // Get Email
    public String getEmail() {
        return email;
    }

    // Set Email
    public void setEmail(String email) {
        this.email = email;
    }

    // Get Password
    public String getPassword() {
        return password;
    }

    // Set Password
    public void setPassword(String password) {
        this.password = password;
    }

    // Get Role
    public String getRole() {
        return role;
    }

    // Set Role
    public void setRole(String role) {
        this.role = role;
    }
}