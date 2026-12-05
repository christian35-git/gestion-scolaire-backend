import { beforeEach, describe, expect, it, jest } from '@jest/globals';
import { NotFoundException } from '@nestjs/common';

import type { StudentRepository } from '../../domain/repositories/student.repository.js';

import { DeleteStudentUseCase } from './delete-student.use-case.js';
import { Student } from '../../domain/entities/student.entity.js';

describe('DeleteStudentUseCase', () => {
  let useCase: DeleteStudentUseCase;
  let studentRepository: jest.Mocked<StudentRepository>;

  beforeEach(() => {
    studentRepository = {
      save: jest.fn(),
      findById: jest.fn(),
      findAll: jest.fn(),
      findByClassId: jest.fn<() => Promise<Student[]>>().mockResolvedValue([]),
      update: jest.fn(),
      deleteById: jest.fn(),
    };

    useCase = new DeleteStudentUseCase(studentRepository);
  });

  it('should delete an existing student', async () => {
    studentRepository.deleteById.mockResolvedValue(true);

    await expect(
      useCase.execute('student-123'),
    ).resolves.toBeUndefined();

    expect(studentRepository.deleteById.mock.calls).toEqual([
      ['student-123'],
    ]);
  });

  it('should throw NotFoundException when student does not exist', async () => {
    studentRepository.deleteById.mockResolvedValue(false);

    await expect(
      useCase.execute('unknown-id'),
    ).rejects.toThrow(NotFoundException);

    expect(studentRepository.deleteById.mock.calls).toEqual([
      ['unknown-id'],
    ]);
  });
});