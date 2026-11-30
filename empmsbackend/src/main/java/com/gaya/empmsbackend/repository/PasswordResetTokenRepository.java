package com.gaya.empmsbackend.repository;

import com.gaya.empmsbackend.entity.Employee;
import com.gaya.empmsbackend.entity.PasswordResetToken;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface PasswordResetTokenRepository extends JpaRepository<PasswordResetToken, Long> {
    Optional<PasswordResetToken> findByToken(String token);
    void deleteByEmployee(Employee employee);
}
