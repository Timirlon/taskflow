package edu.taskflow.controller;

import edu.taskflow.dto.AuthDto.*;
import edu.taskflow.repository.AccountRepository;
import jakarta.servlet.http.*;
import jakarta.validation.Valid;
import org.springframework.security.authentication.*;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.context.SecurityContextRepository;
import org.springframework.security.web.csrf.CsrfToken;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    private final AuthenticationManager manager;
    private final SecurityContextRepository contexts;
    private final AccountRepository accounts;

    public AuthController(AuthenticationManager manager, SecurityContextRepository contexts,
                          AccountRepository accounts) {
        this.manager = manager;
        this.contexts = contexts;
        this.accounts = accounts;
    }

    @GetMapping("/csrf")
    Csrf csrf(CsrfToken token) {
        return new Csrf(token.getHeaderName(), token.getToken());
    }

    @PostMapping("/login")
    Profile login(@Valid @RequestBody Login login, HttpServletRequest request, HttpServletResponse response) {
        var user = manager.authenticate(UsernamePasswordAuthenticationToken.unauthenticated(
                login.username(), login.password()));
        request.getSession().invalidate();
        var context = SecurityContextHolder.createEmptyContext();
        context.setAuthentication(user);
        SecurityContextHolder.setContext(context);
        contexts.saveContext(context, request, response);
        return me(user);
    }

    @GetMapping("/me")
    Profile me(Authentication user) {
        var account = accounts.findByUsername(user.getName()).orElseThrow();
        return new Profile(account.id, account.username, account.fullName, account.email);
    }
}
