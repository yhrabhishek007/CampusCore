package com.vcube.studentportal.repo;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.vcube.studentportal.model.Student;

@Repository
public interface StudentRepo extends JpaRepository<Student, Integer> {

//	Optional<Student> is introduced in Java to avoid NullPointerException when a database query does not find a matching student.
	
	Optional<Student> findByFirstName(String firstName);

//	Student findByFirstName(String firstName);
}