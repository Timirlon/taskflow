package edu.taskflow.dto;

import jakarta.validation.constraints.*;

public final class AuthDto {
    private AuthDto() {}

    public record Login(@NotBlank @Size(max = 100) String username,
                        @NotBlank @Size(max = 72) String password) {}
    public record Profile(Long id, String username, String fullName, String email) {}
    public record Csrf(String headerName, String token) {}
}
