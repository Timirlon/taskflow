package edu.taskflow.controller;

import edu.taskflow.dto.ProjectDto.*;
import edu.taskflow.service.ProjectService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/projects")
public class ProjectController {
    private final ProjectService projects;

    public ProjectController(ProjectService projects) {
        this.projects = projects;
    }

    @GetMapping
    List<Response> list() {
        return projects.list();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    Response create(@Valid @RequestBody Request request) {
        return projects.create(request);
    }

    @GetMapping("/{id}")
    Response get(@PathVariable long id) {
        return projects.get(id);
    }

    @PutMapping("/{id}")
    Response update(@PathVariable long id, @Valid @RequestBody Request request) {
        return projects.update(id, request);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void delete(@PathVariable long id) {
        projects.delete(id);
    }
}
