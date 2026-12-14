package edu.taskflow.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.mock.web.MockHttpSession;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.http.MediaType.APPLICATION_JSON;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest(properties = {
    "spring.datasource.url=jdbc:h2:mem:rest-test;DB_CLOSE_DELAY=-1",
    "spring.jpa.hibernate.ddl-auto=create-drop"
})
@AutoConfigureMockMvc
class RestWorkflowTest {
    @Autowired MockMvc mvc;
    @Autowired ObjectMapper json;

    @Test
    void requiresAuthenticationAndCsrf() throws Exception {
        mvc.perform(get("/api/tasks")).andExpect(status().isUnauthorized());
        mvc.perform(post("/api/auth/login").contentType(APPLICATION_JSON).content("{}"))
                .andExpect(status().isForbidden());
    }

    @Test
    void updatesAnalyticsAndPreservesTasksWhenDeletingProject() throws Exception {
        var initial = csrf(null);
        var login = mvc.perform(post("/api/auth/login").session(initial.session())
                .header("X-CSRF-TOKEN", initial.token()).contentType(APPLICATION_JSON)
                .content("{\"username\":\"demo\",\"password\":\"TaskFlowDemo2026\"}"))
                .andExpect(status().isOk()).andExpect(jsonPath("$.username").value("demo")).andReturn();
        var session = (MockHttpSession) login.getRequest().getSession(false);
        var token = csrf(session).token();
        var original = mvc.perform(get("/api/dashboard/statistics").session(session))
                .andExpect(status().isOk()).andReturn();
        int completed = json.readTree(original.getResponse().getContentAsString()).get("completed").asInt();

        mvc.perform(post("/api/projects").session(session).header("X-CSRF-TOKEN", token)
                .contentType(APPLICATION_JSON).content("{\"name\":\" \"}"))
                .andExpect(status().isBadRequest()).andExpect(jsonPath("$.message").exists());

        var project = mvc.perform(post("/api/projects").session(session).header("X-CSRF-TOKEN", token)
                .contentType(APPLICATION_JSON).content("{\"name\":\"Test workspace\"}"))
                .andExpect(status().isCreated()).andReturn();
        long projectId = json.readTree(project.getResponse().getContentAsString()).get("id").asLong();

        String task = """
                {"title":"Draft defense","status":"TODO","priority":"HIGH","projectId":%d,"dueDate":"2026-12-20"}
                """.formatted(projectId);
        var created = mvc.perform(post("/api/tasks").session(session).header("X-CSRF-TOKEN", token)
                .contentType(APPLICATION_JSON).content(task)).andExpect(status().isCreated()).andReturn();
        long taskId = json.readTree(created.getResponse().getContentAsString()).get("id").asLong();
        mvc.perform(get("/api/tasks").session(session).param("search", "DEFENSE")
                .param("status", "TODO").param("priority", "HIGH").param("projectId", Long.toString(projectId)))
                .andExpect(status().isOk()).andExpect(jsonPath("$[0].title").value("Draft defense"));

        mvc.perform(put("/api/tasks/{id}", taskId).session(session).header("X-CSRF-TOKEN", token)
                .contentType(APPLICATION_JSON).content(task.replace("TODO", "DONE")))
                .andExpect(status().isOk()).andExpect(jsonPath("$.status").value("DONE"));
        mvc.perform(get("/api/dashboard/statistics").session(session))
                .andExpect(status().isOk()).andExpect(jsonPath("$.completed").value(completed + 1));

        mvc.perform(delete("/api/projects/{id}", projectId).session(session).header("X-CSRF-TOKEN", token))
                .andExpect(status().isNoContent());
        mvc.perform(get("/api/tasks/{id}", taskId).session(session))
                .andExpect(status().isOk()).andExpect(jsonPath("$.projectId").isEmpty());
        mvc.perform(delete("/api/tasks/{id}", taskId).session(session).header("X-CSRF-TOKEN", token))
                .andExpect(status().isNoContent());
        mvc.perform(get("/api/tasks/{id}", taskId).session(session)).andExpect(status().isNotFound());

        mvc.perform(post("/api/auth/logout").session(session).header("X-CSRF-TOKEN", token))
                .andExpect(status().isNoContent());
        mvc.perform(get("/api/auth/me")).andExpect(status().isUnauthorized());
    }

    private Csrf csrf(MockHttpSession session) throws Exception {
        var request = get("/api/auth/csrf");
        if (session != null) request.session(session);
        var result = mvc.perform(request).andExpect(status().isOk()).andReturn();
        return new Csrf((MockHttpSession) result.getRequest().getSession(false),
                json.readTree(result.getResponse().getContentAsString()).get("token").asText());
    }

    private record Csrf(MockHttpSession session, String token) {}
}
