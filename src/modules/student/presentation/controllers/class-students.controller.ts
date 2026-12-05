import { Controller, Get, Inject, Param } from '@nestjs/common';

import { GetStudentsByClassUseCase } from '../../application/use-cases/get-students-by-class.use-case.js';

@Controller('classes')
export class ClassStudentsController {
  constructor(
    @Inject(GetStudentsByClassUseCase)
    private readonly getStudentsByClassUseCase: GetStudentsByClassUseCase,
  ) {}

  @Get(':id/students')
  async findStudentsByClass(@Param('id') id: string) {
    return this.getStudentsByClassUseCase.execute(id);
  }
}
