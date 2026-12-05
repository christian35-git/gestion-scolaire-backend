
import { NotFoundException } from '@nestjs/common';

import { Student } from '../../domain/entities/student.entity.js';
import type { StudentRepository } from '../../domain/repositories/student.repository.js';
import type { ClassRepository } from '../../../class/domain/repositories/class.repository.js';

export class GetStudentsByClassUseCase {
  constructor(
    private readonly studentRepository: StudentRepository,
    private readonly classRepository: ClassRepository,
  ) {}

  async execute(classId: string): Promise<Student[]> {
    const existingClass =
      await this.classRepository.findById(classId);

    if (!existingClass) {
      throw new NotFoundException(
        `Class with ID ${classId} not found`,
      );
    }

    return this.studentRepository.findByClassId(classId);
  }
}
