import { UUIDV4 } from "sequelize";
import { Column, DataType, Model, Table } from "sequelize-typescript";

@Table
export class Admin extends Model {
  @Column({ primaryKey: true, type: DataType.UUID, defaultValue: UUIDV4 })
  declare id: string;

  @Column
  declare password: string;

  @Column
  declare firstname: string;

  @Column
  declare lastname: string;

  @Column
  declare tel_number: string;

  @Column
  declare photo: string;

  @Column({ defaultValue: false })
  declare work: boolean;

  @Column({
    type: DataType.ENUM('admin', 'teacher', 'student'),
    allowNull: false,
    defaultValue: 'admin',
  })
  declare role: 'admin' | 'teacher' | 'student';
}
