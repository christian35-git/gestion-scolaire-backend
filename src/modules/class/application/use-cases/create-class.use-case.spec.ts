import { beforeEach, describe, expect, it, jest } from '@jest/globals';

import { Class } from '../../domain/entities/class.entity.js';
import type { ClassRepository } from '../../domain/repositories/class.repository.js';

import { CreateClassUseCase } from './create-class.use-case.js';

describe('CreateClassUseCase', () => {
  let useCase: CreateClassUseCase;
  let classRepository: jest.Mocked<ClassRepository>;

  beforeEach(() => {
    classRepository = {
      save: jest.fn(),
      findById: jest.fn(),
      findAll: jest.fn(),
      update: jest.fn(),
      deleteById: jest.fn(),
    };

    useCase = new CreateClassUseCase(classRepository);
  });

  it('should create a new class', async () => {
    classRepository.save.mockImplementation(async (schoolClass) => schoolClass);

    const result = await useCase.execute({
      name: 'Terminale C',
      level: 'Terminale',
      schoolYear: '2026-2027',
    });

    expect(result).toBeInstanceOf(Class);
    expect(result.id).toBeDefined();
    expect(result.name).toBe('Terminale C');
    expect(result.level).toBe('Terminale');
    expect(result.schoolYear).toBe('2026-2027');
    expect(result.createdAt).toBeInstanceOf(Date);

    expect(classRepository.save.mock.calls).toHaveLength(1);
  });
});
