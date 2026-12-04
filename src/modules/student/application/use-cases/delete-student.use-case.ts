import { NotFoundException } from '@nestjs/common';

import type { StudentRepository } from '../../domain/repositories/student.repository.js';

export class DeleteStudentUseCase {
  constructor(
    private readonly studentRepository: StudentRepository,
  ) {}

  async execute(id: string): Promise<void> {
    const deleted = await this.studentRepository.deleteById(id);

    if (!deleted) {
      throw new NotFoundException(
        `Student with ID ${id} not found`,
      );
    }
  }
}