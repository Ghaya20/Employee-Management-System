package com.gaya.empmsbackend.service;

import com.gaya.empmsbackend.entity.Employee;
import com.gaya.empmsbackend.repository.EmployeeRepository;
import lombok.AllArgsConstructor;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.stream.Collectors;

@Service
@AllArgsConstructor
public class CustomUserDetailsService implements UserDetailsService {
    private final EmployeeRepository employeeRepository;

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        Employee employee = employeeRepository.findByUsername(username).orElseThrow(()->new UsernameNotFoundException("User name "+username+" was not found"));

        return new org.springframework.security.core.userdetails.User(employee.getUsername(), employee.getPassword(), employee.getRoles().stream()
                .map(role->new SimpleGrantedAuthority(role.getName())).collect(Collectors.toList()));
        //userDetails doesnt have checkTokenValidAfter field so v cant add that value into it. but v can create another entity that extends userdetails
        //or v cud simply do wt v have done in JWTAuthenticationFilter
    }
}
