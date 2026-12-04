package com.vcube.studentportal.controller;

import java.util.List;

// --> All the end points we can configure in React
//-----------------------------------------------------
//@GetMapping --> Get all student info into Client
//@PostMapping --> Insert Student Data into DB
//@PutMapping --> Update the student Data
//@DeleteMapping --> Delete the student data in DB
//@PatchMapping --> Partial Update

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.vcube.studentportal.model.Student;
import com.vcube.studentportal.service.StudentService;

//Interview pov --> can you write endpoint url
//http://localhost:9988/student
@CrossOrigin("*")
@RestController // HTTP Method --> Mapping
@RequestMapping("/student")
public class StudentController {

//	field injection
	@Autowired
	StudentService studentService;

	@GetMapping("/wel")
	String welcome() {
		return "Welcome the most easy concept of Spring boot";
	}

//	http://localhost:9988/student/delete/6
	@DeleteMapping("/delete/{sid}")
	String deleteStudent(@PathVariable Integer sid) {
		studentService.deleteStudentById(sid);
		return "Deleted Student " + sid + " Successfully.";

	}

//	http://localhost:9988/student/getAllStudents
	@GetMapping("/getAllStudents")
	List<Student> getAllStudents() {
		return studentService.getAllStudents(); // findAll()1
	}

//	Path variable need not to be same , we write for better readability 
//	also if both Integer sid and GetMapping no need to give , otherwise we can give different name also
//	ex : 	Student getStudent(@PathVariable("sid") Integer id) {

//	http://localhost:9988/student/getStudent/2
	@GetMapping("/getAllStudents/{sid}")
	Student getStudent(@PathVariable Integer sid) {
		return studentService.getStudentByID(sid); // findById(Integer id)
	}

//	http://localhost:9988/student/getStudent/fname/Abhishek
	@GetMapping("/getStudent/fname/{fname}")
	Student getStudent(@PathVariable String fname) {
		return studentService.getStudentByFname(fname); // findByFirstName(String fname)
	}

	@PostMapping("/ss")
	public Student createStudent(@RequestBody Student s) {

		return studentService.createStudent(s); // Created a student -->using save(S)
	}

//	PUT http://localhost:9988/student/update/1

//	http://localhost:9988/student/update/1
	@PutMapping("/update/{sid}")
	Student updateStudent(@RequestBody Student s, @PathVariable Integer sid) {

		return studentService.updateStudent(s, sid);
	}

	// PATCH http://localhost:9988/student/patch/1
	// PATCH http://localhost:9988/student/patch/1
	@PatchMapping("/patch/{sid}")
	Student patchStudent(@RequestBody Student s, @PathVariable Integer sid) {

		return studentService.patchStudent(s, sid);
	}

}
