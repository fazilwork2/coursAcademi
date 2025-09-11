import { Module } from '@nestjs/common';
import { StudentModule } from './student/student.module';
import { TeacherModule } from './teacher/teacher.module';
import { CoursModule } from './cours/cours.module';
import { ConfigModule } from '@nestjs/config';
import { SequelizeModule } from '@nestjs/sequelize';
import { Teacher } from './teacher/model/teacher.model';
import { Student } from './student/model/student.model';
import { Cours } from './cours/model/cours.model';
import { CourseStudent } from './cours/model/coursStudent.model';
import { Admin } from './admin/model/teacher.model';
import { AdminModule } from './admin/admin.module';

@Module({
  imports: [
    SequelizeModule.forRoot({
      dialect: "postgres",
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'ardaa4gg',
      database: 'academia',
      models: [Teacher,Student,Cours,CourseStudent,Admin],

      sync:{force:true},
      synchronize: true,
      autoLoadModels: true,
      logging:false
    }),

    ConfigModule.forRoot({
      envFilePath: '.env',
    }),
    StudentModule,
    TeacherModule,
    CoursModule,
    AdminModule
  ]
})
export class AppModule {}
