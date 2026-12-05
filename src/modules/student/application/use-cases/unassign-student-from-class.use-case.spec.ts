
import { beforeEach, describe, expect, it, jest } from '@jest/globals';
import { NotFoundException } from '@nestjs/common';

import { Student } from '../../domain/entities/student.entity.js';
import type { StudentRepository } from '../../domain/repositories/student.repository.js';

import { UnassignStudentFromClassUseCase } from './unassign-student-from-class.use-case.js';

describe('UnassignStudentFromClassUseCase', () => {
  let useCase: UnassignStudentFromClassUseCase;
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

    useCase = new UnassignStudentFromClassUseCase(studentRepository);
  });

  it('should remove a student from their class', async () => {
    const existingStudent = new Student(
      'student-123',
      'Jean',
      'Rakoto',
      'jean@example.com',
      new Date('2026-12-03T04:27:45.895Z'),
      'class-123',
    );

    studentRepository.findById.mockResolvedValue(existingStudent);
    studentRepository.update.mockImplementation(async (student) => student);

    const result = await useCase.execute('student-123');

    expect(result.classId).toBeNull();
    expect(result.id).toBe('student-123');
    expect(result.firstName).toBe('Jean');
    expect(result.email).toBe('jean@example.com');
    expect(result.createdAt).toEqual(existingStudent.createdAt);

    expect(studentRepository.update.mock.calls).toHaveLength(1);
  });

  it('should throw NotFoundException when student does not exist', async () => {
    studentRepository.findById.mockResolvedValue(null);

    await expect(
      useCase.execute('unknown-student'),
    ).rejects.toThrow(NotFoundException);

    expect(studentRepository.update.mock.calls).toHaveLength(0);
  });

  it('should throw NotFoundException when student disappears during update', async () => {
    const existingStudent = new Student(
      'student-123',
      'Jean',
      'Rakoto',
      'jean@example.com',
      new Date('2026-12-03T04:27:45.895Z'),
      'class-123',
    );

    studentRepository.findById.mockResolvedValue(existingStudent);
    studentRepository.update.mockResolvedValue(null);

    await expect(
      useCase.execute('student-123'),
    ).rejects.toThrow(NotFoundException);
  });
});
