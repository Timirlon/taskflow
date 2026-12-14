package edu.taskflow.repository;

import edu.taskflow.entity.Task;
import edu.taskflow.enums.*;
import java.time.Instant;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface TaskRepository extends JpaRepository<Task, Long> {
    @Query("""
        select t from Task t left join fetch t.project p
        where (:status is null or t.status = :status)
          and (:priority is null or t.priority = :priority)
          and (:projectId is null or p.id = :projectId)
          and (:title = '' or locate(:title, lower(t.title)) > 0)
        order by t.createdAt desc, t.id desc
        """)
    List<Task> filter(@Param("status") Status status, @Param("priority") Priority priority,
                      @Param("projectId") Long projectId, @Param("title") String title);

    @Modifying
    @Query("update Task t set t.project = null, t.updatedAt = :updatedAt where t.project.id = :projectId")
    void unassignProject(@Param("projectId") Long projectId, @Param("updatedAt") Instant updatedAt);
}
