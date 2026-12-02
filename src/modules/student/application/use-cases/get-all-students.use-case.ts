
import { Student } from '../../domain/entities/student.entity';
import { StudentRepository } from '../../domain/repositories/student.repository';

export class GetAllStudentsUseCase {
  constructor(
    private readonly studentRepository: StudentRepository,
  ) {}

  async execute(): Promise<Student[]> {
    return this.studentRepository.findAll();
  }
}
