import { Module } from '@nestjs/common';
import { CoursService } from './cours.service';
import { SequelizeModule } from '@nestjs/sequelize';
import { CourseStudent } from './model/coursStudent.model';
import { Cours } from './model/cours.model';
import { Student } from 'src/student/model/student.model';
import { CoursController } from './cours.controller';

@Module({
  imports: [SequelizeModule.forFeature([Cours, Student, CourseStudent])],  
  controllers: [CoursController],
  providers: [CoursService],
})
export class CoursModule {}
