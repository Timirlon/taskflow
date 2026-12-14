package edu.taskflow.controller;

import edu.taskflow.dto.TaskDto.*;
import edu.taskflow.enums.*;
import edu.taskflow.service.TaskService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/tasks")
public class TaskController {
    private final TaskService tasks;

    public TaskController(TaskService tasks) {
        this.tasks = tasks;
    }

    @GetMapping
    List<Response> list(@RequestParam(required = false) Status status,
                        @RequestParam(required = false) Priority priority,
                        @RequestParam(required = false) Long projectId,
                        @RequestParam(defaultValue = "") String search) {
        return tasks.list(status, priority, projectId, search);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    Response create(@Valid @RequestBody Request request) {
        return tasks.create(request);
    }

    @GetMapping("/{id}")
    Response get(@PathVariable long id) {
        return tasks.get(id);
    }

    @PutMapping("/{id}")
    Response update(@PathVariable long id, @Valid @RequestBody Request request) {
        return tasks.update(id, request);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void delete(@PathVariable long id) {
        tasks.delete(id);
    }
}
