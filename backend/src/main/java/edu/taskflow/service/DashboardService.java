package edu.taskflow.service;

import edu.taskflow.dto.Statistics;
import edu.taskflow.enums.*;
import edu.taskflow.repository.TaskRepository;
import java.time.LocalDate;
import java.util.EnumMap;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class DashboardService {
    private final TaskRepository tasks;

    public DashboardService(TaskRepository tasks) {
        this.tasks = tasks;
    }

    @Transactional(readOnly = true)
    public Statistics statistics() {
        var byStatus = new EnumMap<Status, Long>(Status.class);
        var byPriority = new EnumMap<Priority, Long>(Priority.class);
        for (var status : Status.values()) byStatus.put(status, 0L);
        for (var priority : Priority.values()) byPriority.put(priority, 0L);
        var today = LocalDate.now();
        long overdue = 0;
        var all = tasks.findAll();
        for (var task : all) {
            byStatus.merge(task.status, 1L, Long::sum);
            byPriority.merge(task.priority, 1L, Long::sum);
            if (task.status != Status.DONE && task.dueDate != null && task.dueDate.isBefore(today)) {
                overdue++;
            }
        }
        long completed = byStatus.get(Status.DONE);
        int percentage = all.isEmpty() ? 0 : (int) Math.round(100.0 * completed / all.size());
        return new Statistics(all.size(), completed, byStatus.get(Status.IN_PROGRESS),
                overdue, percentage, byStatus, byPriority);
    }
}
