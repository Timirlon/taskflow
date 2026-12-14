package edu.taskflow.config;

import edu.taskflow.dto.*;
import edu.taskflow.entity.Account;
import edu.taskflow.enums.*;
import edu.taskflow.repository.AccountRepository;
import edu.taskflow.service.*;
import java.time.LocalDate;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

@Component
public class DemoData implements CommandLineRunner {
    private final AccountRepository accounts;
    private final PasswordEncoder encoder;
    private final ProjectService projects;
    private final TaskService tasks;

    public DemoData(AccountRepository accounts, PasswordEncoder encoder, ProjectService projects, TaskService tasks) {
        this.accounts = accounts;
        this.encoder = encoder;
        this.projects = projects;
        this.tasks = tasks;
    }

    @Override
    @Transactional
    public void run(String... args) {
        if (accounts.findByUsername("demo").isPresent()) return;
        var demo = new Account();
        demo.username = "demo";
        demo.passwordHash = encoder.encode("TaskFlowDemo2026");
        demo.fullName = "Morgan Lee";
        demo.email = "morgan@example.test";
        accounts.save(demo);
        var portal = projects.create(new ProjectDto.Request("Student Portal", "Improve assignment visibility and advising workflows."));
        var research = projects.create(new ProjectDto.Request("Research Showcase", "Coordinate reviewers and prepare presentation material."));
        var today = LocalDate.now();
        tasks.create(new TaskDto.Request("Map course navigation", "Document the main student journeys.", Status.DONE, Priority.MEDIUM, portal.id(), today.minusDays(2)));
        tasks.create(new TaskDto.Request("Design assignment overview", "Include deadlines and submission status.", Status.IN_PROGRESS, Priority.HIGH, portal.id(), today.plusDays(4)));
        tasks.create(new TaskDto.Request("Review accessibility notes", "Check headings, contrast and keyboard focus.", Status.TODO, Priority.HIGH, portal.id(), today.minusDays(1)));
        tasks.create(new TaskDto.Request("Confirm reviewer availability", "Collect availability for the final session.", Status.IN_PROGRESS, Priority.MEDIUM, research.id(), today.plusDays(7)));
        tasks.create(new TaskDto.Request("Draft poster template", "Prepare a reusable layout for submissions.", Status.TODO, Priority.LOW, research.id(), today.plusDays(12)));
    }
}
