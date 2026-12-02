import { Body, Controller, Inject, Post } from '@nestjs/common';

import { CreateStudentUseCase } from '../../application/use-cases/create-student.use-case';
import { CreateStudentDto } from '../dto/create-student.dto';

@Controller('students')
export class StudentController {
  constructor(
    @Inject(CreateStudentUseCase)
    private readonly createStudentUseCase: CreateStudentUseCase,
  ) {}

  @Post()
  async create(@Body() dto: CreateStudentDto) {
    return this.createStudentUseCase.execute(dto);
  }
}