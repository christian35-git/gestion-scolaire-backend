import { Class } from '../../domain/entities/class.entity.js';
import type { ClassRepository } from '../../domain/repositories/class.repository.js';

export class GetAllClassesUseCase {
  constructor(
    private readonly classRepository: ClassRepository,
  ) {}

  async execute(): Promise<Class[]> {
    return this.classRepository.findAll();
  }
}
