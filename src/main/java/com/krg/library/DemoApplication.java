package com.krg.library;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.domain.EntityScan;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

@EntityScan("com.krg.library.book.persistence.entity")
@EnableJpaRepositories("com.krg.library.book.persistence.repository")
@SpringBootApplication(scanBasePackages = {"com.krg.library"})
public class DemoApplication {

	public static void main(String[] args) {
		SpringApplication.run(DemoApplication.class, args);
	}

}