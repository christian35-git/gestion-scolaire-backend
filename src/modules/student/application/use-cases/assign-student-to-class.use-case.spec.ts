
import { beforeEach, describe, expect, it, jest } from '@jest/globals';
import { NotFoundException } from '@nestjs/common';

import { Student } from '../../domain/entities/student.entity.js';
import { Class } from '../../../class/domain/entities/class.entity.js';

import type { StudentRepository } from '../../domain/repositories/student.repository.js';
import type { ClassRepository } from '../../../class/domain/repositories/class.repository.js';

import { AssignStudentToClassUseCase } from './assign-student-to-class.use-case.js';

describe('AssignStudentToClassUseCase', () => {
  let useCase: AssignStudentToClassUseCase;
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

    useCase = new AssignStudentToClassUseCase(
      studentRepository,
      classRepository,
    );
  });

  it('should assign an existing student to an existing class', async () => {
    const createdAt = new Date('2026-12-03T04:27:45.895Z');

    const existingStudent = new Student(
      'student-123',
      'Jean',
      'Rakoto',
      'jean@example.com',
      createdAt,
    );

    const existingClass = new Class(
      'class-123',
      'Terminale C',
      'Terminale',
      '2026-2027',
      createdAt,
    );

    studentRepository.findById.mockResolvedValue(existingStudent);
    classRepository.findById.mockResolvedValue(existingClass);
    studentRepository.update.mockImplementation(async (student) => student);

    const result = await useCase.execute({
      studentId: 'student-123',
      classId: 'class-123',
    });

    expect(result.classId).toBe('class-123');
    expect(result.id).toBe('student-123');
    expect(result.firstName).toBe('Jean');

    expect(studentRepository.update.mock.calls).toHaveLength(1);
  });

  it('should throw NotFoundException when student does not exist', async () => {
    studentRepository.findById.mockResolvedValue(null);

    await expect(
      useCase.execute({
        studentId: 'unknown-student',
        classId: 'class-123',
      }),
    ).rejects.toThrow(NotFoundException);

    expect(classRepository.findById.mock.calls).toHaveLength(0);
    expect(studentRepository.update.mock.calls).toHaveLength(0);
  });

  it('should throw NotFoundException when class does not exist', async () => {
    const existingStudent = new Student(
      'student-123',
      'Jean',
      'Rakoto',
      'jean@example.com',
      new Date('2026-12-03T04:27:45.895Z'),
    );

    studentRepository.findById.mockResolvedValue(existingStudent);
    classRepository.findById.mockResolvedValue(null);

    await expect(
      useCase.execute({
        studentId: 'student-123',
        classId: 'unknown-class',
      }),
    ).rejects.toThrow(NotFoundException);

    expect(studentRepository.update.mock.calls).toHaveLength(0);
  });
});
