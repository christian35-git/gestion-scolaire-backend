import { Module } from '@nestjs/common';

import { CreateStudentUseCase } from './application/use-cases/create-student.use-case.js';
import { GetAllStudentsUseCase } from './application/use-cases/get-all-students.use-case.js';
import { GetStudentByIdUseCase } from './application/use-cases/get-student-by-id.use-case.js';
import { UpdateStudentUseCase } from './application/use-cases/update-student.use-case.js';
import { DeleteStudentUseCase } from './application/use-cases/delete-student.use-case.js';

import { STUDENT_REPOSITORY } from './domain/repositories/student-repository.token.js';
import type { StudentRepository } from './domain/repositories/student.repository.js';
import { PrismaStudentRepository } from './infrastructure/persistence/prisma-student.repository.js';
import { StudentController } from './presentation/controllers/student.controller.js';
import { ClassStudentsController } from './presentation/controllers/class-students.controller.js';

import { AssignStudentToClassUseCase } from './application/use-cases/assign-student-to-class.use-case.js';

import { ClassModule } from '../class/class.module.js';
import { CLASS_REPOSITORY } from '../class/domain/repositories/class-repository.token.js';
import type { ClassRepository } from '../class/domain/repositories/class.repository.js';

import { UnassignStudentFromClassUseCase } from './application/use-cases/unassign-student-from-class.use-case.js';
import { GetStudentsByClassUseCase } from './application/use-cases/get-students-by-class.use-case.js';

@Module({
  imports: [ClassModule],
  controllers: [StudentController, ClassStudentsController],
  providers: [
    {
      provide: STUDENT_REPOSITORY,
      useClass: PrismaStudentRepository,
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
    {
      provide: AssignStudentToClassUseCase,
      useFactory: (
        studentRepository: StudentRepository,
        classRepository: ClassRepository,
      ) =>
        new AssignStudentToClassUseCase(
          studentRepository,
          classRepository,
        ),
      inject: [STUDENT_REPOSITORY, CLASS_REPOSITORY],
    },
    {
      provide: UnassignStudentFromClassUseCase,
      useFactory: (studentRepository: StudentRepository) =>
        new UnassignStudentFromClassUseCase(studentRepository),
      inject: [STUDENT_REPOSITORY],
    },
    {
      provide: GetStudentsByClassUseCase,
      useFactory: (
        studentRepository: StudentRepository,
        classRepository: ClassRepository,
      ) =>
        new GetStudentsByClassUseCase(
          studentRepository,
          classRepository,
        ),
      inject: [STUDENT_REPOSITORY, CLASS_REPOSITORY],
    },
  ],
  exports: [
    CreateStudentUseCase,
    GetAllStudentsUseCase,
    GetStudentByIdUseCase,
    UpdateStudentUseCase,
    DeleteStudentUseCase,
    AssignStudentToClassUseCase,
    UnassignStudentFromClassUseCase,
    GetStudentsByClassUseCase,
  ],
})
export class StudentModule {}

