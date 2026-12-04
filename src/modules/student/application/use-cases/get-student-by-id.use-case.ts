import { NotFoundException } from '@nestjs/common';

import { Student } from '../../domain/entities/student.entity.js';
import type { StudentRepository } from '../../domain/repositories/student.repository.js';

export class GetStudentByIdUseCase {
  constructor(
    private readonly studentRepository: StudentRepository,
  ) {}

  async execute(id: string): Promise<Student> {
    const student = await this.studentRepository.findById(id);

    if (!student) {
      throw new NotFoundException(
        `Student with ID ${id} not found`,
      );
    }

    return student;
  }
}
