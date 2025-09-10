import { Module } from '@nestjs/common';
import { StudentService } from './student.service';
import { StudentController } from './student.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { Student } from './model/student.model';
import { Cours } from 'src/cours/model/cours.model';
import { CourseStudent } from 'src/cours/model/coursStudent.model';

@Module({
  imports:[SequelizeModule.forFeature([Student,Cours,CourseStudent])],
  controllers: [StudentController],
  providers: [StudentService],
})
export class StudentModule {}
