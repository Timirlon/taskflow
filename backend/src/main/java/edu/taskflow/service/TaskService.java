package edu.taskflow.service;

import edu.taskflow.dto.TaskDto.*;
import edu.taskflow.entity.Task;
import edu.taskflow.enums.*;
import edu.taskflow.exception.NotFoundException;
import edu.taskflow.mapper.WorkMapper;
import edu.taskflow.repository.TaskRepository;
import java.util.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
public class TaskService {
    private final TaskRepository tasks;
    private final ProjectService projects;

    public TaskService(TaskRepository tasks, ProjectService projects) {
        this.tasks = tasks;
        this.projects = projects;
    }

    public List<Response> list(Status status, Priority priority, Long projectId, String search) {
        return tasks.filter(status, priority, projectId, search.strip().toLowerCase(Locale.ROOT))
                .stream().map(WorkMapper::task).toList();
    }

    public Response get(long id) {
        return WorkMapper.task(require(id));
    }

    @Transactional
    public Response create(Request request) {
        return save(new Task(), request);
    }

    @Transactional
    public Response update(long id, Request request) {
        return save(require(id), request);
    }

    @Transactional
    public void delete(long id) {
        tasks.delete(require(id));
    }

    private Task require(long id) {
        return tasks.findById(id).orElseThrow(() -> new NotFoundException("Task not found."));
    }

    private Response save(Task task, Request request) {
        task.title = request.title().strip();
        task.description = request.description();
        task.status = request.status();
        task.priority = request.priority();
        task.project = request.projectId() == null ? null : projects.require(request.projectId());
        task.dueDate = request.dueDate();
        return WorkMapper.task(tasks.saveAndFlush(task));
    }
}
