import { Injectable } from '@nestjs/common';

import { Student } from '../../domain/entities/student.entity.js';
import type { StudentRepository } from '../../domain/repositories/student.repository.js';
import { PrismaService } from '../../../../shared/infrastructure/prisma/prisma.service.js';
import type { Student as PrismaStudent } from '../../../../generated/prisma/client.js';

@Injectable()
export class PrismaStudentRepository implements StudentRepository {
  constructor(private readonly prisma: PrismaService) {}

  private toDomain(student: PrismaStudent): Student {
    return new Student(
      student.id,
      student.firstName,
      student.lastName,
      student.email,
      student.createdAt,
      student.classId,
    );
  }

  async save(student: Student): Promise<Student> {
    const created = await this.prisma.student.create({
      data: {
        id: student.id,
        firstName: student.firstName,
        lastName: student.lastName,
        email: student.email,
        createdAt: student.createdAt,
        classId: student.classId,
      },
    });

    return this.toDomain(created);
  }

  async findById(id: string): Promise<Student | null> {
    const student = await this.prisma.student.findUnique({
      where: { id },
    });

    return student ? this.toDomain(student) : null;
  }

  async findAll(): Promise<Student[]> {
    const students = await this.prisma.student.findMany();

    return students.map((student) => this.toDomain(student));
  }

  async findByClassId(classId: string): Promise<Student[]> {
    const students = await this.prisma.student.findMany({
      where: { classId },
    });

    return students.map((student) => this.toDomain(student));
  }

  async update(student: Student): Promise<Student | null> {
    const result = await this.prisma.student.updateMany({
      where: { id: student.id },
      data: {
        firstName: student.firstName,
        lastName: student.lastName,
        email: student.email,
        classId: student.classId,
      },
    });

    if (result.count === 0) {
      return null;
    }

    return this.findById(student.id);
  }

  async deleteById(id: string): Promise<boolean> {
    const result = await this.prisma.student.deleteMany({
      where: { id },
    });

    return result.count > 0;
  }
}
