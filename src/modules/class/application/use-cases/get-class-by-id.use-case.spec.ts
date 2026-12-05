import { beforeEach, describe, expect, it, jest } from '@jest/globals';
import { NotFoundException } from '@nestjs/common';

import { Class } from '../../domain/entities/class.entity.js';
import type { ClassRepository } from '../../domain/repositories/class.repository.js';

import { GetClassByIdUseCase } from './get-class-by-id.use-case.js';

describe('GetClassByIdUseCase', () => {
  let useCase: GetClassByIdUseCase;
  let classRepository: jest.Mocked<ClassRepository>;

  beforeEach(() => {
    classRepository = {
      save: jest.fn(),
      findById: jest.fn(),
      findAll: jest.fn(),
      update: jest.fn(),
      deleteById: jest.fn(),
    };

    useCase = new GetClassByIdUseCase(classRepository);
  });

  it('should return an existing class', async () => {
    const schoolClass = new Class(
      'class-123',
      'Terminale C',
      'Terminale',
      '2026-2027',
      new Date('2026-12-05T05:00:00.000Z'),
    );

    classRepository.findById.mockResolvedValue(schoolClass);

    const result = await useCase.execute('class-123');

    expect(result).toEqual(schoolClass);
    expect(result.id).toBe('class-123');
    expect(classRepository.findById.mock.calls).toEqual([
      ['class-123'],
    ]);
  });

  it('should throw NotFoundException when class does not exist', async () => {
    classRepository.findById.mockResolvedValue(null);

    await expect(
      useCase.execute('unknown-id'),
    ).rejects.toThrow(NotFoundException);

    expect(classRepository.findById.mock.calls).toEqual([
      ['unknown-id'],
    ]);
  });
});
