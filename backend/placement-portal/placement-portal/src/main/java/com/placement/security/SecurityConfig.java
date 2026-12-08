package com.placement.security;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;

import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

import java.util.List;

@Configuration
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtAuthenticationFilter;

    public SecurityConfig(
            JwtAuthenticationFilter jwtAuthenticationFilter) {

        this.jwtAuthenticationFilter =
                jwtAuthenticationFilter;
    }


    @Bean
    public SecurityFilterChain securityFilterChain(
            HttpSecurity http) throws Exception {

        http

            // =========================================
            // CORS
            // =========================================

            .cors(Customizer.withDefaults())


            // =========================================
            // CSRF
            // =========================================

            .csrf(csrf -> csrf.disable())


            // =========================================
            // JWT = STATELESS
            // =========================================

            .sessionManagement(session ->
                session.sessionCreationPolicy(
                    SessionCreationPolicy.STATELESS
                )
            )


            // =========================================
            // AUTHORIZATION RULES
            // =========================================

            .authorizeHttpRequests(auth -> auth


                // -------------------------------------
                // CORS preflight
                // -------------------------------------

                .requestMatchers(
                    HttpMethod.OPTIONS,
                    "/**"
                ).permitAll()


                // -------------------------------------
                // Authentication
                // -------------------------------------

                .requestMatchers(
                    "/api/auth/**"
                ).permitAll()


                // =====================================
                // ADMIN APIs
                // =====================================

                .requestMatchers(
                    "/api/admin/**"
                ).hasRole("ADMIN")


                // =====================================
                // TEST RESULTS
                // =====================================

                // Students/Admins must be logged in
                .requestMatchers(
                    "/api/results/**"
                ).authenticated()


                // =====================================
                // CODING SUBMISSIONS
                // =====================================

                // Submit code
                // Students and Admins can submit
                .requestMatchers(
                    HttpMethod.POST,
                    "/api/coding/submissions"
                ).authenticated()


                // View own submissions
                .requestMatchers(
                    "/api/coding/submissions/user/**"
                ).authenticated()


                // View all submissions for a problem
                // Only Admin
                .requestMatchers(
                    "/api/coding/submissions/problem/**"
                ).hasRole("ADMIN")


                // =====================================
                // APTITUDE CRUD
                // =====================================

                // Create aptitude question
                .requestMatchers(
                    HttpMethod.POST,
                    "/api/aptitude/**"
                ).hasRole("ADMIN")


                // Update aptitude question
                .requestMatchers(
                    HttpMethod.PUT,
                    "/api/aptitude/**"
                ).hasRole("ADMIN")


                // Delete aptitude question
                .requestMatchers(
                    HttpMethod.DELETE,
                    "/api/aptitude/**"
                ).hasRole("ADMIN")


                // =====================================
                // MOCK TEST CRUD
                // =====================================

                // Create mock test question
                .requestMatchers(
                    HttpMethod.POST,
                    "/api/mock-test/**"
                ).hasRole("ADMIN")


                // Update mock test question
                .requestMatchers(
                    HttpMethod.PUT,
                    "/api/mock-test/**"
                ).hasRole("ADMIN")


                // Delete mock test question
                .requestMatchers(
                    HttpMethod.DELETE,
                    "/api/mock-test/**"
                ).hasRole("ADMIN")


                // =====================================
                // CODING PROBLEM CRUD
                // =====================================

                // Create coding problem
                .requestMatchers(
                    HttpMethod.POST,
                    "/api/coding/**"
                ).hasRole("ADMIN")


                // Update coding problem
                .requestMatchers(
                    HttpMethod.PUT,
                    "/api/coding/**"
                ).hasRole("ADMIN")


                // Delete coding problem
                .requestMatchers(
                    HttpMethod.DELETE,
                    "/api/coding/**"
                ).hasRole("ADMIN")


                // =====================================
                // OTHER REQUESTS
                // =====================================

                // GET aptitude questions
                // GET mock test questions
                // GET coding problems
                // Other currently existing GET APIs
                .anyRequest().permitAll()
            )


            // =========================================
            // JWT FILTER
            // =========================================

            .addFilterBefore(
                jwtAuthenticationFilter,
                UsernamePasswordAuthenticationFilter.class
            );


        return http.build();
    }


    // =============================================
    // CORS CONFIGURATION
    // =============================================

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {

        CorsConfiguration configuration =
                new CorsConfiguration();


        // React frontend
        configuration.setAllowedOrigins(
                List.of(
                    "http://localhost:5173"
                )
        );


        // Allowed HTTP methods
        configuration.setAllowedMethods(
                List.of(
                    "GET",
                    "POST",
                    "PUT",
                    "DELETE",
                    "OPTIONS"
                )
        );


        // Allow Authorization header
        configuration.setAllowedHeaders(
                List.of("*")
        );


        // Headers frontend can read
        configuration.setExposedHeaders(
                List.of("Authorization")
        );


        // JWT is sent in Authorization header,
        // not through browser cookies.
        configuration.setAllowCredentials(false);


        UrlBasedCorsConfigurationSource source =
                new UrlBasedCorsConfigurationSource();


        source.registerCorsConfiguration(
                "/**",
                configuration
        );


        return source;
    }
}