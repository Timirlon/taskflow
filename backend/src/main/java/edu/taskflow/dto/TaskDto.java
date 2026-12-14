package edu.taskflow.dto;

import edu.taskflow.enums.*;
import jakarta.validation.constraints.*;
import java.time.*;

public final class TaskDto {
    private TaskDto() {}

    public record Request(@NotBlank @Size(max = 160) String title,
                          @Size(max = 2000) String description,
                          @NotNull Status status, @NotNull Priority priority,
                          @Positive Long projectId, LocalDate dueDate) {}
    public record Response(Long id, String title, String description, Status status,
                           Priority priority, Long projectId, LocalDate dueDate,
                           Instant createdAt, Instant updatedAt) {}
}
