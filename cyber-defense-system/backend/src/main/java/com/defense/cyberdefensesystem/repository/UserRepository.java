package com.defense.cyberdefensesystem.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.defense.cyberdefensesystem.model.User;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByUsername(String username);
}
