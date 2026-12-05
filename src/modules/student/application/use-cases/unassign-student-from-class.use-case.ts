
import { NotFoundException } from '@nestjs/common';

import { Student } from '../../domain/entities/student.entity.js';
import type { StudentRepository } from '../../domain/repositories/student.repository.js';

export class UnassignStudentFromClassUseCase {
  constructor(
    private readonly studentRepository: StudentRepository,
  ) {}

  async execute(studentId: string): Promise<Student> {
    const existingStudent =
      await this.studentRepository.findById(studentId);

    if (!existingStudent) {
      throw new NotFoundException(
        `Student with ID ${studentId} not found`,
      );
    }

    const unassignedStudent = new Student(
      existingStudent.id,
      existingStudent.firstName,
      existingStudent.lastName,
      existingStudent.email,
      existingStudent.createdAt,
      null,
    );

    const student =
      await this.studentRepository.update(unassignedStudent);

    if (!student) {
      throw new NotFoundException(
        `Student with ID ${studentId} not found`,
      );
    }

    return student;
  }
}
