package com.vcube.studentportal.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.vcube.studentportal.model.Student;
import com.vcube.studentportal.repo.StudentRepo;

//How to Do --> Business Logics

@Service
public class StudentServiceImpl implements StudentService {

	@Autowired
	StudentRepo studentRepo;

	@Override
	public Student createStudent(Student s) {
		return studentRepo.save(s);
	}

	@Override
	public List<Student> getAllStudents() {

		return studentRepo.findAll();
	}

	@Override
	public Student getStudentByID(Integer sid) {

		return studentRepo.findById(sid).orElseThrow(); // orElseThrow and get() are used to throw exceptions
	}

	@Override
	public Student updateStudent(Student s, Integer id) {

		Student studentInfofromDB = getStudentByID(id);

		studentInfofromDB.setFirstName(s.getFirstName());
		studentInfofromDB.setLastName(s.getLastName());
		studentInfofromDB.setAge(s.getAge());
		studentInfofromDB.setGender(s.getGender());
		studentInfofromDB.setEmail(s.getEmail());
		studentInfofromDB.setPhoneNumber(s.getPhoneNumber());
		studentInfofromDB.setAddress(s.getAddress());
		studentInfofromDB.setDepartment(s.getDepartment());
		studentInfofromDB.setCourseName(s.getCourseName());
		studentInfofromDB.setSemester(s.getSemester());
		studentInfofromDB.setTotalMarks(s.getTotalMarks());
		studentInfofromDB.setPercentage(s.getPercentage());
		studentInfofromDB.setDateOfBirth(s.getDateOfBirth());
		studentInfofromDB.setEnrollmentDate(s.getEnrollmentDate());

		return studentRepo.save(studentInfofromDB);
	}

	@Override
	public void deleteStudentById(Integer id) {
		studentRepo.deleteById(id);

	}

	public Student getStudentByFname(String name) {
		return studentRepo.findByFirstName(name).get();
	}

	@Override
	public Student patchStudent(Student s, Integer sid) {

		Student existingStudent = studentRepo.findById(sid)
				.orElseThrow(() -> new RuntimeException("Student not found: " + sid));

		if (s.getFirstName() != null)
			existingStudent.setFirstName(s.getFirstName());

		if (s.getLastName() != null)
			existingStudent.setLastName(s.getLastName());

		if (s.getAge() != null)
			existingStudent.setAge(s.getAge());

		if (s.getGender() != null)
			existingStudent.setGender(s.getGender());

		if (s.getEmail() != null)
			existingStudent.setEmail(s.getEmail());

		if (s.getPhoneNumber() != null)
			existingStudent.setPhoneNumber(s.getPhoneNumber());

		if (s.getAddress() != null)
			existingStudent.setAddress(s.getAddress());

		if (s.getDepartment() != null)
			existingStudent.setDepartment(s.getDepartment());

		if (s.getCourseName() != null)
			existingStudent.setCourseName(s.getCourseName());

		if (s.getSemester() != null)
			existingStudent.setSemester(s.getSemester());

		if (s.getTotalMarks() != null)
			existingStudent.setTotalMarks(s.getTotalMarks());

		if (s.getPercentage() != null)
			existingStudent.setPercentage(s.getPercentage());

		if (s.getDateOfBirth() != null)
			existingStudent.setDateOfBirth(s.getDateOfBirth());

		if (s.getEnrollmentDate() != null)
			existingStudent.setEnrollmentDate(s.getEnrollmentDate());

		return studentRepo.save(existingStudent);
	}

}
