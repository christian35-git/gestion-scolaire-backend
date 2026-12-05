import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Inject,
  Param,
  Post,
  Put,
} from '@nestjs/common';

import { CreateStudentUseCase } from '../../application/use-cases/create-student.use-case.js';
import { GetAllStudentsUseCase } from '../../application/use-cases/get-all-students.use-case.js';
import { GetStudentByIdUseCase } from '../../application/use-cases/get-student-by-id.use-case.js';
import { UpdateStudentUseCase } from '../../application/use-cases/update-student.use-case.js';
import { DeleteStudentUseCase } from '../../application/use-cases/delete-student.use-case.js';

import { CreateStudentDto } from '../dto/create-student.dto.js';
import { UpdateStudentDto } from '../dto/update-student.dto.js';

@Controller('students')
export class StudentController {
  constructor(
    @Inject(CreateStudentUseCase)
    private readonly createStudentUseCase: CreateStudentUseCase,

    @Inject(GetAllStudentsUseCase)
    private readonly getAllStudentsUseCase: GetAllStudentsUseCase,

    @Inject(GetStudentByIdUseCase)
    private readonly getStudentByIdUseCase: GetStudentByIdUseCase,

    @Inject(UpdateStudentUseCase)
    private readonly updateStudentUseCase: UpdateStudentUseCase,

    @Inject(DeleteStudentUseCase)
    private readonly deleteStudentUseCase: DeleteStudentUseCase,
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

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() dto: UpdateStudentDto,
  ) {
    return this.updateStudentUseCase.execute({
      id,
      firstName: dto.firstName,
      lastName: dto.lastName,
      email: dto.email,
    });
  }

  @Delete(':id')
  @HttpCode(204)
  async remove(@Param('id') id: string): Promise<void> {
    return this.deleteStudentUseCase.execute(id);
  }
}

