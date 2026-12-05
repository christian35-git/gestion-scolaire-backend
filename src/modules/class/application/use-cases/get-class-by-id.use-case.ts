
import { NotFoundException } from '@nestjs/common';

import { Class } from '../../domain/entities/class.entity.js';
import type { ClassRepository } from '../../domain/repositories/class.repository.js';

export class GetClassByIdUseCase {
  constructor(
    private readonly classRepository: ClassRepository,
  ) {}

  async execute(id: string): Promise<Class> {
    const schoolClass = await this.classRepository.findById(id);

    if (!schoolClass) {
      throw new NotFoundException(
        `Class with ID ${id} not found`,
      );
    }

    return schoolClass;
  }
}
