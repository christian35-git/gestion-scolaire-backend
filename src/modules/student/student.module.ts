import { Module } from '@nestjs/common';

import { CreateStudentUseCase } from './application/use-cases/create-student.use-case.js';
import { GetAllStudentsUseCase } from './application/use-cases/get-all-students.use-case.js';
import { GetStudentByIdUseCase } from './application/use-cases/get-student-by-id.use-case.js';
import { UpdateStudentUseCase } from './application/use-cases/update-student.use-case.js';
import { DeleteStudentUseCase } from './application/use-cases/delete-student.use-case.js';

import { STUDENT_REPOSITORY } from './domain/repositories/student-repository.token.js';
import type { StudentRepository } from './domain/repositories/student.repository.js';
import { InMemoryStudentRepository } from './infrastructure/persistence/in-memory-student.repository.js';
import { StudentController } from './presentation/controllers/student.controller.js';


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
    {
      provide: GetStudentByIdUseCase,
      useFactory: (studentRepository: StudentRepository) =>
        new GetStudentByIdUseCase(studentRepository),
      inject: [STUDENT_REPOSITORY],
    },
    {
      provide: UpdateStudentUseCase,
      useFactory: (studentRepository: StudentRepository) =>
        new UpdateStudentUseCase(studentRepository),
      inject: [STUDENT_REPOSITORY],
    },
    {
      provide: DeleteStudentUseCase,
      useFactory: (studentRepository: StudentRepository) =>
        new DeleteStudentUseCase(studentRepository),
      inject: [STUDENT_REPOSITORY],
    },
  ],
  exports: [
    CreateStudentUseCase,
    GetAllStudentsUseCase,
    GetStudentByIdUseCase,
    UpdateStudentUseCase,
    DeleteStudentUseCase,
  ],
})
export class StudentModule {}

