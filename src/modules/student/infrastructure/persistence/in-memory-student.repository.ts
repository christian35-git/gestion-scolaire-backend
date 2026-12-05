import { Injectable } from '@nestjs/common';

import { Student } from '../../domain/entities/student.entity.js';
import { StudentRepository } from '../../domain/repositories/student.repository.js';

@Injectable()
export class InMemoryStudentRepository implements StudentRepository {
  private readonly students = new Map<string, Student>();

  async save(student: Student): Promise<Student> {
    this.students.set(student.id, student);

    return student;
  }

  async findById(id: string): Promise<Student | null> {
    return this.students.get(id) ?? null;
  }

  async findAll(): Promise<Student[]> {
    return Array.from(this.students.values());
  }

  async findByClassId(classId: string): Promise<Student[]> {
    return Array.from(this.students.values()).filter(
      (student) => student.classId === classId,
    );
  }

  async update(student: Student): Promise<Student | null> {
    if (!this.students.has(student.id)) {
      return null;
    }
    this.students.set(student.id, student);
    return student;
  }

  async deleteById(id: string): Promise<boolean> {
    return this.students.delete(id);
  }
}
