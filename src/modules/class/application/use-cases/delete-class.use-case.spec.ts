import { beforeEach, describe, expect, it, jest } from '@jest/globals';
import { NotFoundException } from '@nestjs/common';

import type { ClassRepository } from '../../domain/repositories/class.repository.js';

import { DeleteClassUseCase } from './delete-class.use-case.js';

describe('DeleteClassUseCase', () => {
  let useCase: DeleteClassUseCase;
  let classRepository: jest.Mocked<ClassRepository>;

  beforeEach(() => {
    classRepository = {
      save: jest.fn(),
      findById: jest.fn(),
      findAll: jest.fn(),
      update: jest.fn(),
      deleteById: jest.fn(),
    };

    useCase = new DeleteClassUseCase(classRepository);
  });

  it('should delete an existing class', async () => {
    classRepository.deleteById.mockResolvedValue(true);

    await expect(
      useCase.execute('class-123'),
    ).resolves.toBeUndefined();

    expect(classRepository.deleteById.mock.calls).toEqual([
      ['class-123'],
    ]);
  });

  it('should throw NotFoundException when class does not exist', async () => {
    classRepository.deleteById.mockResolvedValue(false);

    await expect(
      useCase.execute('unknown-id'),
    ).rejects.toThrow(NotFoundException);

    expect(classRepository.deleteById.mock.calls).toEqual([
      ['unknown-id'],
    ]);
  });
});
