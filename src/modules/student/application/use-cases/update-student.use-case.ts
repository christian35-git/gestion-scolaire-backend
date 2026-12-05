import { NotFoundException } from '@nestjs/common';

import { Student } from '../../domain/entities/student.entity.js';
import type { StudentRepository } from '../../domain/repositories/student.repository.js';

export interface UpdateStudentInput {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
}

export class UpdateStudentUseCase {
  constructor(
    private readonly studentRepository: StudentRepository,
  ) { }

  async execute(input: UpdateStudentInput): Promise<Student> {
    const existingStudent = await this.studentRepository.findById(input.id);

    if (!existingStudent) {
      throw new NotFoundException(
        `Student with ID ${input.id} not found`,
      );
    }

    const updatedStudent = new Student(
      existingStudent.id,
      input.firstName,
      input.lastName,
      input.email,
      existingStudent.createdAt,
      existingStudent.classId,
    );

    const student = await this.studentRepository.update(updatedStudent);

    if (!student) {
      throw new NotFoundException(
        `Student with ID ${input.id} not found`,
      );
    }
    return student;
  }
}