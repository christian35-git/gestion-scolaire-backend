
import { Injectable } from '@nestjs/common';

import { Class as DomainClass } from '../../domain/entities/class.entity.js';
import type { ClassRepository } from '../../domain/repositories/class.repository.js';

import { PrismaService } from '../../../../shared/infrastructure/prisma/prisma.service.js';
import type { Class as PrismaClass } from '../../../../generated/prisma/client.js';

@Injectable()
export class PrismaClassRepository implements ClassRepository {
  constructor(private readonly prisma: PrismaService) {}

  private toDomain(schoolClass: PrismaClass): DomainClass {
    return new DomainClass(
      schoolClass.id,
      schoolClass.name,
      schoolClass.level,
      schoolClass.schoolYear,
      schoolClass.createdAt,
    );
  }

  async save(schoolClass: DomainClass): Promise<DomainClass> {
    const created = await this.prisma.class.create({
      data: {
        id: schoolClass.id,
        name: schoolClass.name,
        level: schoolClass.level,
        schoolYear: schoolClass.schoolYear,
        createdAt: schoolClass.createdAt,
      },
    });

    return this.toDomain(created);
  }

  async findById(id: string): Promise<DomainClass | null> {
    const schoolClass = await this.prisma.class.findUnique({
      where: { id },
    });

    return schoolClass ? this.toDomain(schoolClass) : null;
  }

  async findAll(): Promise<DomainClass[]> {
    const classes = await this.prisma.class.findMany();

    return classes.map((schoolClass) => this.toDomain(schoolClass));
  }

  async update(schoolClass: DomainClass): Promise<DomainClass | null> {
    const result = await this.prisma.class.updateMany({
      where: { id: schoolClass.id },
      data: {
        name: schoolClass.name,
        level: schoolClass.level,
        schoolYear: schoolClass.schoolYear,
      },
    });

    if (result.count === 0) {
      return null;
    }

    return this.findById(schoolClass.id);
  }

  async deleteById(id: string): Promise<boolean> {
    const result = await this.prisma.class.deleteMany({
      where: { id },
    });

    return result.count > 0;
  }
}
