import { Student } from '../../domain/entities/student.entity.js';
import { StudentRepository } from '../../domain/repositories/student.repository.js';

export interface CreateStudentInput {
  firstName: string;
  lastName: string;
  email: string;
}

export class CreateStudentUseCase {
  constructor(
    private readonly studentRepository: StudentRepository,
  ) {}

  async execute(input: CreateStudentInput): Promise<Student> {
    const student = new Student(
      crypto.randomUUID(),
      input.firstName,
      input.lastName,
      input.email,
      new Date(),
    );

    return this.studentRepository.save(student);
  }
}