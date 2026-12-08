package com.placement.controller;

import com.placement.dto.UserResponse;
import com.placement.service.UserService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(
    origins = "http://localhost:5173",
    methods = {
        RequestMethod.GET,
        RequestMethod.OPTIONS
    }
)
public class AdminUserController {

    private final UserService userService;

    public AdminUserController(UserService userService) {
        this.userService = userService;
    }

    // Get all registered users
    @GetMapping("/users")
    public List<UserResponse> getAllUsers() {

        return userService.getAllUsers();
    }
}