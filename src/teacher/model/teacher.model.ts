import { UUIDV4 } from "sequelize";
import { Column, DataType, HasMany, Model, Table } from "sequelize-typescript";
import { Cours } from "src/cours/model/cours.model";

@Table
export class Teacher extends Model {
  @Column({ primaryKey: true, type: DataType.UUID, defaultValue: UUIDV4 })
  declare id: string;

  @Column
  declare password: string;

  @Column
  declare firstname: string;

  @Column
  declare lastname: string;

  @Column({ type: DataType.STRING, defaultValue: 'teacher' })
role: string;


  @Column
  declare tel_number: string;

  @Column
  declare photo: string;

  @Column({ defaultValue: false })
  declare work: boolean;

  @HasMany(() => Cours)
  courses: Cours[];
}
