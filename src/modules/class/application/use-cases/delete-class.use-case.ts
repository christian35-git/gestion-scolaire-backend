
import { NotFoundException } from '@nestjs/common';

import type { ClassRepository } from '../../domain/repositories/class.repository.js';

export class DeleteClassUseCase {
  constructor(
    private readonly classRepository: ClassRepository,
  ) {}

  async execute(id: string): Promise<void> {
    const deleted = await this.classRepository.deleteById(id);

    if (!deleted) {
      throw new NotFoundException(
        `Class with ID ${id} not found`,
      );
    }
  }
}
