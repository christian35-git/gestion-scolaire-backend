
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

import { CreateClassUseCase } from '../../application/use-cases/create-class.use-case.js';
import { GetAllClassesUseCase } from '../../application/use-cases/get-all-classes.use-case.js';
import { GetClassByIdUseCase } from '../../application/use-cases/get-class-by-id.use-case.js';
import { UpdateClassUseCase } from '../../application/use-cases/update-class.use-case.js';
import { DeleteClassUseCase } from '../../application/use-cases/delete-class.use-case.js';

import { CreateClassDto } from '../dto/create-class.dto.js';
import { UpdateClassDto } from '../dto/update-class.dto.js';

@Controller('classes')
export class ClassController {
  constructor(
    @Inject(CreateClassUseCase)
    private readonly createClassUseCase: CreateClassUseCase,

    @Inject(GetAllClassesUseCase)
    private readonly getAllClassesUseCase: GetAllClassesUseCase,

    @Inject(GetClassByIdUseCase)
    private readonly getClassByIdUseCase: GetClassByIdUseCase,

    @Inject(UpdateClassUseCase)
    private readonly updateClassUseCase: UpdateClassUseCase,

    @Inject(DeleteClassUseCase)
    private readonly deleteClassUseCase: DeleteClassUseCase,
  ) {}

  @Post()
  async create(@Body() dto: CreateClassDto) {
    return this.createClassUseCase.execute(dto);
  }

  @Get()
  async findAll() {
    return this.getAllClassesUseCase.execute();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.getClassByIdUseCase.execute(id);
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() dto: UpdateClassDto,
  ) {
    return this.updateClassUseCase.execute({
      id,
      name: dto.name,
      level: dto.level,
      schoolYear: dto.schoolYear,
    });
  }

  @Delete(':id')
  @HttpCode(204)
  async remove(@Param('id') id: string): Promise<void> {
    return this.deleteClassUseCase.execute(id);
  }
}
