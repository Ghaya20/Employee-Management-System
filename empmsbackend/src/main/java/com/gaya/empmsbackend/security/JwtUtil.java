package com.gaya.empmsbackend.security;

import com.gaya.empmsbackend.entity.Employee;
import com.gaya.empmsbackend.entity.Role;
import com.gaya.empmsbackend.repository.EmployeeRepository;
import io.jsonwebtoken.JwtException;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;
import lombok.AllArgsConstructor;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Component;

import javax.crypto.SecretKey;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.Date;
import java.util.Optional;
import java.util.Set;
import java.util.stream.Collectors;

@Component
@AllArgsConstructor
public class JwtUtil {

    //secret Key
    private static final SecretKey secretKey = Jwts.SIG.HS512.key().build();

    //expiration time
    private final int jwtExpirationMs = 86400000;

    private EmployeeRepository employeeRepository;

    public String generateToken(String username) {
        Employee employee = employeeRepository.findByUsername(username).orElseThrow(() -> new UsernameNotFoundException("Username: " + username + "not found"));
        Set<Role> roles = employee.getRoles();

        return Jwts.builder().subject(username).claim("roles", roles.stream()
                        .map(role -> role.getName()).collect(Collectors.joining(",")))
                .issuedAt(new Date())
                .expiration(new Date(new Date().getTime() + jwtExpirationMs))
                .signWith(secretKey)
                .compact();
    }

    //extract username
    public String extractUsername(String token) {
        return Jwts.parser().verifyWith(secretKey).build().parseSignedClaims(token).getPayload().getSubject();
    }

    //extract roles
    public Set<String> extractRoles(String token) {
        String roleString = Jwts.parser().verifyWith(secretKey).build().parseSignedClaims(token).getPayload().get("roles", String.class);
        return Set.of(roleString.split(","));
    }

    //extract issuedAt for token
    public LocalDateTime extractIssuedAt(String token){
        Date issuedAt = Jwts.parser().verifyWith(secretKey).build().parseSignedClaims(token).getPayload().getIssuedAt();
        return issuedAt.toInstant().atZone(ZoneId.systemDefault()).toLocalDateTime();
    }

    //Validate Token
    public boolean isTokenValid(String token){
        try{
            Jwts.parser().verifyWith(secretKey).build().parseSignedClaims(token);
            return true;
        }
        catch(JwtException | IllegalArgumentException e){
            return false;
        }
    }

}
