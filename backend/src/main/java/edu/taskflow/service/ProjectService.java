package edu.taskflow.service;

import edu.taskflow.dto.ProjectDto.*;
import edu.taskflow.entity.Project;
import edu.taskflow.exception.NotFoundException;
import edu.taskflow.mapper.WorkMapper;
import edu.taskflow.repository.*;
import java.time.Instant;
import java.util.List;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
public class ProjectService {
    private final ProjectRepository projects;
    private final TaskRepository tasks;

    public ProjectService(ProjectRepository projects, TaskRepository tasks) {
        this.projects = projects;
        this.tasks = tasks;
    }

    public List<Response> list() {
        return projects.findAll(Sort.by("name", "id")).stream().map(WorkMapper::project).toList();
    }

    public Response get(long id) {
        return WorkMapper.project(require(id));
    }

    public Project require(long id) {
        return projects.findById(id).orElseThrow(() -> new NotFoundException("Project not found."));
    }

    @Transactional
    public Response create(Request request) {
        return save(new Project(), request);
    }

    @Transactional
    public Response update(long id, Request request) {
        return save(require(id), request);
    }

    private Response save(Project project, Request request) {
        project.name = request.name().strip();
        project.description = request.description();
        return WorkMapper.project(projects.save(project));
    }

    @Transactional
    public void delete(long id) {
        var project = require(id);
        tasks.unassignProject(id, Instant.now());
        projects.delete(project);
    }
}
