// course-student.model.ts
import { Column, DataType, ForeignKey, Model, Table } from 'sequelize-typescript';
import { Cours } from 'src/cours/model/cours.model';
import { Student } from 'src/student/model/student.model';

@Table({ tableName: 'course_students' })
export class CourseStudent extends Model {
  @ForeignKey(() => Cours)
  @Column
  coursId: number;

  @ForeignKey(() => Student)
  @Column
  studentId: number;

  @Column({ type: DataType.DATE })
  lastMarked: Date;

  @Column({ type: DataType.BOOLEAN, defaultValue: false })
  arrived: boolean; 
}
