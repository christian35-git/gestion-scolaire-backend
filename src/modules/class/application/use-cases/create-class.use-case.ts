import { Class } from '../../domain/entities/class.entity.js';
import type { ClassRepository } from '../../domain/repositories/class.repository.js';

export interface CreateClassInput {
  name: string;
  level: string;
  schoolYear: string;
}

export class CreateClassUseCase {
  constructor(
    private readonly classRepository: ClassRepository,
  ) {}

  async execute(input: CreateClassInput): Promise<Class> {
    const schoolClass = new Class(
      crypto.randomUUID(),
      input.name,
      input.level,
      input.schoolYear,
      new Date(),
    );

    return this.classRepository.save(schoolClass);
  }
}
