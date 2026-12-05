
import { NotFoundException } from '@nestjs/common';

import { Class } from '../../domain/entities/class.entity.js';
import type { ClassRepository } from '../../domain/repositories/class.repository.js';

export interface UpdateClassInput {
  id: string;
  name: string;
  level: string;
  schoolYear: string;
}

export class UpdateClassUseCase {
  constructor(
    private readonly classRepository: ClassRepository,
  ) {}

  async execute(input: UpdateClassInput): Promise<Class> {
    const existingClass = await this.classRepository.findById(
      input.id,
    );

    if (!existingClass) {
      throw new NotFoundException(
        `Class with ID ${input.id} not found`,
      );
    }

    const schoolClass = new Class(
      existingClass.id,
      input.name,
      input.level,
      input.schoolYear,
      existingClass.createdAt,
    );

    const updatedClass = await this.classRepository.update(
      schoolClass,
    );

    if (!updatedClass) {
      throw new NotFoundException(
        `Class with ID ${input.id} not found`,
      );
    }

    return updatedClass;
  }
}
