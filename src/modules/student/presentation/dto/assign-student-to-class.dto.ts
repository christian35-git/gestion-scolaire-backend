
import { IsUUID } from 'class-validator';

export class AssignStudentToClassDto {
  @IsUUID()
  classId: string;
}
