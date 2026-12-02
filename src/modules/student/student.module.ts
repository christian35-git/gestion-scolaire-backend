import { Module } from '@nestjs/common';

import { CreateStudentUseCase } from './application/use-cases/create-student.use-case';
import { STUDENT_REPOSITORY } from './domain/repositories/student-repository.token';
import type { StudentRepository } from './domain/repositories/student.repository';
import { InMemoryStudentRepository } from './infrastructure/persistence/in-memory-student.repository';
import { StudentController } from './presentation/controllers/student.controller';
import { GetAllStudentsUseCase } from './application/use-cases/get-all-students.use-case';

@Module({
  controllers: [StudentController],
  providers: [
    {
      provide: STUDENT_REPOSITORY,
      useClass: InMemoryStudentRepository,
    },
    {
      provide: CreateStudentUseCase,
      useFactory: (studentRepository: StudentRepository) =>
        new CreateStudentUseCase(studentRepository),
      inject: [STUDENT_REPOSITORY],
    },
    {
      provide: GetAllStudentsUseCase,
      useFactory: (studentRepository: StudentRepository) =>
        new GetAllStudentsUseCase(studentRepository),
      inject: [STUDENT_REPOSITORY],
    },
  ],
  exports: [CreateStudentUseCase, GetAllStudentsUseCase],
})
export class StudentModule {}

