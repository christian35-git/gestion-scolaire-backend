import { Body, Controller, Get, Inject, Param, Post } from '@nestjs/common';

import { CreateStudentUseCase } from '../../application/use-cases/create-student.use-case';
import { GetAllStudentsUseCase } from '../../application/use-cases/get-all-students.use-case';
import { CreateStudentDto } from '../dto/create-student.dto';
import { GetStudentByIdUseCase } from '../../application/use-cases/get-student-by-id.use-case';

@Controller('students')
export class StudentController {
  constructor(
    @Inject(CreateStudentUseCase)
    private readonly createStudentUseCase: CreateStudentUseCase,

    @Inject(GetAllStudentsUseCase)
    private readonly getAllStudentsUseCase: GetAllStudentsUseCase,

    @Inject(GetStudentByIdUseCase)
    private readonly getStudentByIdUseCase: GetStudentByIdUseCase,
  ) {}

  @Post()
  async create(@Body() dto: CreateStudentDto) {
    return this.createStudentUseCase.execute(dto);
  }

  @Get()
  async findAll() {
    return this.getAllStudentsUseCase.execute();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.getStudentByIdUseCase.execute(id);
  }
}

