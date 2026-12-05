import { Student } from "../entities/student.entity.js";

export interface StudentRepository{
    save(student: Student): Promise<Student>;

    findById(id: string): Promise<Student | null>;

    findAll(): Promise<Student[]>;

    findByClassId(classId: string): Promise<Student[]>;

    update(student: Student): Promise<Student | null>;

    deleteById(id: string): Promise<boolean>;
}
