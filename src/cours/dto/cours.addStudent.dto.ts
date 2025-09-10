import { IsUUID } from 'class-validator';

export class AddStudentDto {
  @IsUUID()
  courseId: string;

  @IsUUID()
  studentId: string;
}
