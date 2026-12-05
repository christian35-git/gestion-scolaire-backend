
import { beforeEach, describe, expect, it, jest } from '@jest/globals';
import { NotFoundException } from '@nestjs/common';

import { Student } from '../../domain/entities/student.entity.js';
import { Class } from '../../../class/domain/entities/class.entity.js';

import type { StudentRepository } from '../../domain/repositories/student.repository.js';
import type { ClassRepository } from '../../../class/domain/repositories/class.repository.js';

import { GetStudentsByClassUseCase } from './get-students-by-class.use-case.js';

describe('GetStudentsByClassUseCase', () => {
  let useCase: GetStudentsByClassUseCase;
  let studentRepository: jest.Mocked<StudentRepository>;
  let classRepository: jest.Mocked<ClassRepository>;

  beforeEach(() => {
    studentRepository = {
      save: jest.fn(),
      findById: jest.fn(),
      findAll: jest.fn(),
      findByClassId: jest.fn<() => Promise<Student[]>>().mockResolvedValue([]),
      update: jest.fn(),
      deleteById: jest.fn(),
    };

    classRepository = {
      save: jest.fn(),
      findById: jest.fn(),
      findAll: jest.fn(),
      update: jest.fn(),
      deleteById: jest.fn(),
    };

    useCase = new GetStudentsByClassUseCase(
      studentRepository,
      classRepository,
    );
  });

  it('should return students belonging to an existing class', async () => {
    const createdAt = new Date('2026-12-03T04:27:45.895Z');

    const existingClass = new Class(
      'class-123',
      'Terminale C',
      'Terminale',
      '2026-2027',
      createdAt,
    );

    const students = [
      new Student(
        'student-123',
        'Jean',
        'Rakoto',
        'jean@example.com',
        createdAt,
        'class-123',
      ),
      new Student(
        'student-456',
        'Marie',
        'Rabe',
        'marie@example.com',
        createdAt,
        'class-123',
      ),
    ];

    classRepository.findById.mockResolvedValue(existingClass);
    studentRepository.findByClassId.mockResolvedValue(students);

    const result = await useCase.execute('class-123');

    expect(result).toHaveLength(2);
    expect(result[0].classId).toBe('class-123');
    expect(result[1].classId).toBe('class-123');
    expect(studentRepository.findByClassId.mock.calls).toEqual([['class-123']]);
  });

  it('should return an empty array when the class has no students', async () => {
    const existingClass = new Class(
      'class-123',
      'Terminale C',
      'Terminale',
      '2026-2027',
      new Date('2026-12-03T04:27:45.895Z'),
    );

    classRepository.findById.mockResolvedValue(existingClass);
    studentRepository.findByClassId.mockResolvedValue([]);

    const result = await useCase.execute('class-123');

    expect(result).toEqual([]);
  });

  it('should throw NotFoundException when class does not exist', async () => {
    classRepository.findById.mockResolvedValue(null);

    await expect(
      useCase.execute('unknown-class'),
    ).rejects.toThrow(NotFoundException);

    expect(studentRepository.findByClassId.mock.calls).toHaveLength(0);
  });
});
