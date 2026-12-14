package edu.taskflow.mapper;

import edu.taskflow.dto.*;
import edu.taskflow.entity.*;

public final class WorkMapper {
    private WorkMapper() {}

    public static ProjectDto.Response project(Project entity) {
        return new ProjectDto.Response(entity.id, entity.name, entity.description, entity.createdAt);
    }

    public static TaskDto.Response task(Task entity) {
        return new TaskDto.Response(entity.id, entity.title, entity.description, entity.status,
                entity.priority, entity.project == null ? null : entity.project.getId(),
                entity.dueDate, entity.createdAt, entity.updatedAt);
    }
}
