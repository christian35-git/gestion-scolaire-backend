
import { Class } from '../entities/class.entity.js';

export interface ClassRepository {
  save(schoolClass: Class): Promise<Class>;

  findById(id: string): Promise<Class | null>;

  findAll(): Promise<Class[]>;

  update(schoolClass: Class): Promise<Class | null>;

  deleteById(id: string): Promise<boolean>;
}
