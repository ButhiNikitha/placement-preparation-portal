package com.placement.controller;

import com.placement.dto.UserResponse;
import com.placement.entity.User;
import com.placement.security.JwtService;
import com.placement.service.UserService;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(
    origins = "http://localhost:5173",
    methods = {
        RequestMethod.POST,
        RequestMethod.GET,
        RequestMethod.PUT,
        RequestMethod.DELETE,
        RequestMethod.OPTIONS
    }
)
public class UserController {

    private final UserService userService;
    private final JwtService jwtService;

    public UserController(
            UserService userService,
            JwtService jwtService) {

        this.userService = userService;
        this.jwtService = jwtService;
    }

    // Register
    @PostMapping("/register")
    public UserResponse register(
            @RequestBody User user) {

        User savedUser =
                userService.registerUser(user);

        return new UserResponse(
                savedUser.getId(),
                savedUser.getFullName(),
                savedUser.getEmail(),
                savedUser.getRole()
        );
    }


    // Login
    @PostMapping("/login")
    public UserResponse login(
            @RequestBody User user) {

        User loggedInUser =
                userService.loginUser(
                        user.getEmail(),
                        user.getPassword()
                );

        if (loggedInUser == null) {
            return null;
        }

        // Generate JWT token
        String token =
                jwtService.generateToken(
                        loggedInUser.getEmail(),
                        loggedInUser.getRole()
                );

        return new UserResponse(
                loggedInUser.getId(),
                loggedInUser.getFullName(),
                loggedInUser.getEmail(),
                loggedInUser.getRole(),
                token
        );
    }
}