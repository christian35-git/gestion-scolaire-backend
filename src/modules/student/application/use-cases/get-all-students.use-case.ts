
import { Student } from '../../domain/entities/student.entity.js';
import { StudentRepository } from '../../domain/repositories/student.repository.js';

export class GetAllStudentsUseCase {
  constructor(
    private readonly studentRepository: StudentRepository,
  ) {}

  async execute(): Promise<Student[]> {
    return this.studentRepository.findAll();
  }
}
