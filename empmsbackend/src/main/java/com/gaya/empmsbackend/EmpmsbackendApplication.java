package com.gaya.empmsbackend;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class EmpmsbackendApplication {

	public static void main(String[] args) {
        SpringApplication.run(EmpmsbackendApplication.class, args);
        //PROBLEMS:
        //1 - ENV FILES DONT GET LOADED BUT ENV VAR IN EDIT CONFIGURATIONS DO
        //2 - IM USING TOKENSVALIDAFTER FOR LOGOUT FOR NOW - CHANGE IT TO access + refresh tokens LATER
        //3 - SAVING PROFILE IMAGE - TOUGH
	}

}
