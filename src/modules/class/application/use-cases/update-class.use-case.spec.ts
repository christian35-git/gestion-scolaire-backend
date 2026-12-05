import { beforeEach, describe, expect, it, jest } from '@jest/globals';
import { NotFoundException } from '@nestjs/common';

import { Class } from '../../domain/entities/class.entity.js';
import type { ClassRepository } from '../../domain/repositories/class.repository.js';

import { UpdateClassUseCase } from './update-class.use-case.js';

describe('UpdateClassUseCase', () => {
  let useCase: UpdateClassUseCase;
  let classRepository: jest.Mocked<ClassRepository>;

  beforeEach(() => {
    classRepository = {
      save: jest.fn(),
      findById: jest.fn(),
      findAll: jest.fn(),
      update: jest.fn(),
      deleteById: jest.fn(),
    };

    useCase = new UpdateClassUseCase(classRepository);
  });

  it('should update an existing class', async () => {
    const createdAt = new Date('2026-12-05T05:00:00.000Z');

    const existingClass = new Class(
      'class-123',
      'Première A',
      'Première',
      '2025-2026',
      createdAt,
    );

    classRepository.findById.mockResolvedValue(existingClass);
    classRepository.update.mockImplementation(async (schoolClass) => schoolClass);

    const result = await useCase.execute({
      id: 'class-123',
      name: 'Terminale C',
      level: 'Terminale',
      schoolYear: '2026-2027',
    });

    expect(result.name).toBe('Terminale C');
    expect(result.level).toBe('Terminale');
    expect(result.schoolYear).toBe('2026-2027');
    expect(result.id).toBe('class-123');
    expect(result.createdAt).toBe(createdAt);

    expect(classRepository.findById.mock.calls).toEqual([
      ['class-123'],
    ]);

    expect(classRepository.update.mock.calls).toHaveLength(1);
  });

  it('should throw NotFoundException when class does not exist', async () => {
    classRepository.findById.mockResolvedValue(null);

    await expect(
      useCase.execute({
        id: 'unknown-id',
        name: 'Terminale C',
        level: 'Terminale',
        schoolYear: '2026-2027',
      }),
    ).rejects.toThrow(NotFoundException);

    expect(classRepository.update.mock.calls).toHaveLength(0);
  });

  it('should throw NotFoundException when class disappears during update', async () => {
    const existingClass = new Class(
      'class-123',
      'Première A',
      'Première',
      '2025-2026',
      new Date('2026-12-05T05:00:00.000Z'),
    );

    classRepository.findById.mockResolvedValue(existingClass);
    classRepository.update.mockResolvedValue(null);

    await expect(
      useCase.execute({
        id: 'class-123',
        name: 'Terminale C',
        level: 'Terminale',
        schoolYear: '2026-2027',
      }),
    ).rejects.toThrow(NotFoundException);
  });
});
