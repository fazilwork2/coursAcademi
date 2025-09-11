import { UUIDV4 } from "sequelize";
import { BelongsToMany, Column, DataType, Model, Table } from "sequelize-typescript";
import { Cours } from "src/cours/model/cours.model";
import { CourseStudent } from "src/cours/model/coursStudent.model";

@Table({ tableName: 'students' })
export class Student extends Model {
  @Column({ primaryKey: true, type: DataType.UUID, defaultValue: UUIDV4 })
  declare id: string;

  @Column
  declare firstname: string;

  @Column
  declare lastname: string;

  @Column
  declare tel_number: string;

  @Column
  declare parants_firstname: string;

  @Column
  declare parants_lastname: string;

  @Column
  declare parants_number: string;

  @Column({ defaultValue: false })
  declare studing:boolean 


  @Column({type:DataType.DATE})
  declare studingEnd:string 


  @Column
  declare photo?: string;

  @Column
  declare paid: boolean;

  @Column
  declare balanc: number;

@Column({ type: DataType.DATE, allowNull: true })
  declare paidtimeEnd?: Date | null;

  @Column({ type: DataType.DATE, allowNull: true })
  declare paidtime?: Date | null;

  @Column
  declare password: string;


  @Column({ type: DataType.STRING, defaultValue: 'student' })
role: string;



  @BelongsToMany(() => Cours, () => CourseStudent)
  courses: Cours[];
}
