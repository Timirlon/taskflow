package edu.taskflow.dto;

import jakarta.validation.constraints.*;
import java.time.Instant;

public final class ProjectDto {
    private ProjectDto() {}

    public record Request(@NotBlank @Size(max = 120) String name,
                          @Size(max = 2000) String description) {}
    public record Response(Long id, String name, String description, Instant createdAt) {}
}
