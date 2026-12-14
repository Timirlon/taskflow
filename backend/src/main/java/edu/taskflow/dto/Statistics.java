package edu.taskflow.dto;

import edu.taskflow.enums.*;
import java.util.Map;

public record Statistics(long total, long completed, long inProgress, long overdue,
                         int completionPercentage, Map<Status, Long> byStatus,
                         Map<Priority, Long> byPriority) {}
