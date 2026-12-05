import { beforeEach, describe, expect, it, jest } from '@jest/globals';

import { Class } from '../../domain/entities/class.entity.js';
import type { ClassRepository } from '../../domain/repositories/class.repository.js';

import { GetAllClassesUseCase } from './get-all-classes.use-case.js';

describe('GetAllClassesUseCase', () => {
  let useCase: GetAllClassesUseCase;
  let classRepository: jest.Mocked<ClassRepository>;

  beforeEach(() => {
    classRepository = {
      save: jest.fn(),
      findById: jest.fn(),
      findAll: jest.fn(),
      update: jest.fn(),
      deleteById: jest.fn(),
    };

    useCase = new GetAllClassesUseCase(classRepository);
  });

  it('should return all classes', async () => {
    const classes = [
      new Class(
        'class-123',
        'Terminale C',
        'Terminale',
        '2026-2027',
        new Date('2026-12-05T05:00:00.000Z'),
      ),
      new Class(
        'class-456',
        'Première A',
        'Première',
        '2026-2027',
        new Date('2026-12-05T05:30:00.000Z'),
      ),
    ];

    classRepository.findAll.mockResolvedValue(classes);

    const result = await useCase.execute();

    expect(result).toEqual(classes);
    expect(result).toHaveLength(2);

    expect(classRepository.findAll.mock.calls).toHaveLength(1);
  });

  it('should return an empty array when no classes exist', async () => {
    classRepository.findAll.mockResolvedValue([]);

    const result = await useCase.execute();

    expect(result).toEqual([]);
    expect(classRepository.findAll.mock.calls).toHaveLength(1);
  });
});
