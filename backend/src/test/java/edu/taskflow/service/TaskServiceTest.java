package edu.taskflow.service;

import edu.taskflow.dto.TaskDto.Request;
import edu.taskflow.entity.*;
import edu.taskflow.enums.*;
import edu.taskflow.exception.NotFoundException;
import edu.taskflow.repository.TaskRepository;
import java.time.LocalDate;
import java.util.Optional;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

class TaskServiceTest {
    private final TaskRepository tasks = mock(TaskRepository.class);
    private final ProjectService projects = mock(ProjectService.class);
    private final TaskService service = new TaskService(tasks, projects);

    @Test
    void assignsProjectAndTrimsTitleWhenCreatingTask() {
        var project = new Project();
        project.id = 9L;
        when(projects.require(9L)).thenReturn(project);
        when(tasks.saveAndFlush(any(Task.class))).thenAnswer(invocation -> invocation.getArgument(0));
        var deadline = LocalDate.of(2026, 12, 20);

        var task = service.create(new Request("  Review chapter  ", null, Status.TODO, Priority.HIGH, 9L, deadline));

        assertEquals("Review chapter", task.title());
        assertEquals(9L, task.projectId());
        assertEquals(deadline, task.dueDate());
        assertEquals(Status.TODO, task.status());
    }

    @Test
    void returnsNotFoundWhenUpdatingMissingTask() {
        when(tasks.findById(42L)).thenReturn(Optional.empty());
        assertThrows(NotFoundException.class, () -> service.update(42L,
                new Request("Draft", null, Status.DONE, Priority.LOW, null, null)));
        verify(tasks, never()).saveAndFlush(any(Task.class));
    }
}
