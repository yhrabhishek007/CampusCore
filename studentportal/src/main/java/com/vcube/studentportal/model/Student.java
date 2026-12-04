package com.vcube.studentportal.model;

import java.time.LocalDate;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import lombok.Getter;
import lombok.Setter;



@Entity
@Table(name="student")
@Setter
@Getter
public class Student {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	Integer studentId;
	String firstName;
	String lastName;
	Integer age;
	String gender;
	String email;
	String phoneNumber;
	String address;
	String department;
	String courseName;
	Integer semester;
	Double totalMarks;
	Double percentage;
	LocalDate dateOfBirth;
	LocalDate enrollmentDate;
	

}
