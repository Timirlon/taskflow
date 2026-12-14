package edu.taskflow.controller;

import edu.taskflow.dto.Statistics;
import edu.taskflow.service.DashboardService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {
    private final DashboardService dashboard;

    public DashboardController(DashboardService dashboard) {
        this.dashboard = dashboard;
    }

    @GetMapping("/statistics")
    Statistics statistics() {
        return dashboard.statistics();
    }
}
