
import { NotFoundException } from '@nestjs/common';

import { Student } from '../../domain/entities/student.entity.js';
import type { StudentRepository } from '../../domain/repositories/student.repository.js';
import type { ClassRepository } from '../../../class/domain/repositories/class.repository.js';

export interface AssignStudentToClassInput {
  studentId: string;
  classId: string;
}

export class AssignStudentToClassUseCase {
  constructor(
    private readonly studentRepository: StudentRepository,
    private readonly classRepository: ClassRepository,
  ) {}

  async execute(input: AssignStudentToClassInput): Promise<Student> {
    const existingStudent = await this.studentRepository.findById(
      input.studentId,
    );

    if (!existingStudent) {
      throw new NotFoundException(
        `Student with ID ${input.studentId} not found`,
      );
    }

    const existingClass = await this.classRepository.findById(
      input.classId,
    );

    if (!existingClass) {
      throw new NotFoundException(
        `Class with ID ${input.classId} not found`,
      );
    }

    const assignedStudent = new Student(
      existingStudent.id,
      existingStudent.firstName,
      existingStudent.lastName,
      existingStudent.email,
      existingStudent.createdAt,
      existingClass.id,
    );

    const student = await this.studentRepository.update(assignedStudent);

    if (!student) {
      throw new NotFoundException(
        `Student with ID ${input.studentId} not found`,
      );
    }

    return student;
  }
}
