import { Module } from '@nestjs/common';

import { CreateClassUseCase } from './application/use-cases/create-class.use-case.js';
import { GetAllClassesUseCase } from './application/use-cases/get-all-classes.use-case.js';
import { GetClassByIdUseCase } from './application/use-cases/get-class-by-id.use-case.js';
import { UpdateClassUseCase } from './application/use-cases/update-class.use-case.js';
import { DeleteClassUseCase } from './application/use-cases/delete-class.use-case.js';

import { CLASS_REPOSITORY } from './domain/repositories/class-repository.token.js';
import type { ClassRepository } from './domain/repositories/class.repository.js';

import { PrismaClassRepository } from './infrastructure/persistence/prisma-class.repository.js';
import { ClassController } from './presentation/controllers/class.controller.js';

@Module({
  controllers: [ClassController],
  providers: [
    {
      provide: CLASS_REPOSITORY,
      useClass: PrismaClassRepository,
    },
    {
      provide: CreateClassUseCase,
      useFactory: (repository: ClassRepository) =>
        new CreateClassUseCase(repository),
      inject: [CLASS_REPOSITORY],
    },
    {
      provide: GetAllClassesUseCase,
      useFactory: (repository: ClassRepository) =>
        new GetAllClassesUseCase(repository),
      inject: [CLASS_REPOSITORY],
    },
    {
      provide: GetClassByIdUseCase,
      useFactory: (repository: ClassRepository) =>
        new GetClassByIdUseCase(repository),
      inject: [CLASS_REPOSITORY],
    },
    {
      provide: UpdateClassUseCase,
      useFactory: (repository: ClassRepository) =>
        new UpdateClassUseCase(repository),
      inject: [CLASS_REPOSITORY],
    },
    {
      provide: DeleteClassUseCase,
      useFactory: (repository: ClassRepository) =>
        new DeleteClassUseCase(repository),
      inject: [CLASS_REPOSITORY],
    },
  ],
  exports: [CLASS_REPOSITORY],
})
export class ClassModule {}
