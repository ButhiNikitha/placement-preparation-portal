package com.placement.service;

import com.placement.dto.UserResponse;
import com.placement.entity.User;
import com.placement.repository.UserRepository;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final BCryptPasswordEncoder passwordEncoder;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
        this.passwordEncoder = new BCryptPasswordEncoder();
    }

    // ==========================================
    // REGISTER USER
    // ==========================================
    public User registerUser(User user) {

        // Encrypt the password before saving
        user.setPassword(passwordEncoder.encode(user.getPassword()));

        // Every user registering through the normal
        // registration page must always be a STUDENT.
        user.setRole("STUDENT");

        return userRepository.save(user);
    }

    // ==========================================
    // LOGIN USER
    // ==========================================
    public User loginUser(String email, String password) {

        Optional<User> optionalUser = userRepository.findByEmail(email);

        if (optionalUser.isPresent()) {

            User user = optionalUser.get();

            // Compare entered password with encrypted password
            if (passwordEncoder.matches(password, user.getPassword())) {
                return user;
            }
        }

        // Invalid email or password
        return null;
    }

    // ==========================================
    // AUTHENTICATE USER
    // ==========================================
    // Kept for compatibility with any other class
    // that may already be using authenticate().
    public User authenticate(String email, String password) {
        return loginUser(email, password);
    }

    // ==========================================
    // GET ALL USERS
    // ==========================================
    public List<UserResponse> getAllUsers() {

        return userRepository.findAll()
                .stream()
                .map(user -> new UserResponse(
                        user.getId(),
                        user.getFullName(),
                        user.getEmail(),
                        user.getRole()
                ))
                .collect(Collectors.toList());
    }
}