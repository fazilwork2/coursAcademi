import { UUIDV4 } from "sequelize";
import { BelongsTo, BelongsToMany, Column, DataType, ForeignKey, Model, Table } from "sequelize-typescript";
import { Student } from "src/student/model/student.model";
import { CourseStudent } from "./coursStudent.model";
import { Teacher } from "src/teacher/model/teacher.model";

@Table({ tableName: 'courses' })
export class Cours extends Model {
  @Column({ primaryKey: true, type: DataType.UUID, defaultValue: UUIDV4 })
  declare id: string;


  @ForeignKey(() => Teacher)
  @Column({ type: DataType.UUID })
  declare teacherId: string;

  @BelongsTo(() => Teacher)
  teacher: Teacher;

  @BelongsToMany(() => Student, () => CourseStudent)
  students: Student[];

  @Column
  declare timeOnday: string;

  @Column
  declare cost: string;

  @Column
  declare timeOnWeek: string;

  @Column
  declare title: string;

  @Column({ type: DataType.DATE })
  declare timeToStart: Date;

  @Column({ type: DataType.DATE })
  declare timeToEnd: Date;
}
