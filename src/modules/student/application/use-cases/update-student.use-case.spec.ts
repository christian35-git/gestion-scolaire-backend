import { beforeEach, describe, expect, it, jest } from '@jest/globals';
import { NotFoundException } from '@nestjs/common';

import { Student } from '../../domain/entities/student.entity.js';
import type { StudentRepository } from '../../domain/repositories/student.repository.js';

import { UpdateStudentUseCase } from './update-student.use-case.js';

describe('UpdateStudentUseCase', () => {
    let useCase: UpdateStudentUseCase;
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

        useCase = new UpdateStudentUseCase(studentRepository);
    });

    it('should update an existing student', async () => {
        const createdAt = new Date('2026-12-03T04:27:45.895Z');

        const existingStudent = new Student(
            'student-123',
            'Jean',
            'Rakoto',
            'jean@example.com',
            createdAt,
            'class-123',
        );

        studentRepository.findById.mockResolvedValue(existingStudent);

        studentRepository.update.mockImplementation(async (student) => student);

        const result = await useCase.execute({
            id: 'student-123',
            firstName: 'Christian',
            lastName: 'Ratsimbazafy',
            email: 'christian@example.com',
        });

        expect(result.firstName).toBe('Christian');
        expect(result.lastName).toBe('Ratsimbazafy');
        expect(result.email).toBe('christian@example.com');
        expect(result.id).toBe('student-123');
        expect(result.createdAt).toBe(createdAt);
        expect(result.classId).toBe('class-123');

        expect(studentRepository.findById.mock.calls).toEqual([
            ['student-123'],
        ]);

        expect(studentRepository.update.mock.calls).toHaveLength(1);
    });

    it('should throw NotFoundException when student does not exist', async () => {
        studentRepository.findById.mockResolvedValue(null);

        await expect(
            useCase.execute({
                id: 'unknown-id',
                firstName: 'Christian',
                lastName: 'Ratsimbazafy',
                email: 'christian@example.com',
            }),
        ).rejects.toThrow(NotFoundException);

        expect(studentRepository.update.mock.calls).toHaveLength(0);
    });
});
