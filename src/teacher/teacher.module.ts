import { Module } from '@nestjs/common';
import { TeacherService } from './teacher.service';
import { TeacherController } from './teacher.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { Teacher } from './model/teacher.model';
import { JwtModule } from '@nestjs/jwt';
import { jwtConstants } from './constants';
import { Student } from 'src/student/model/student.model';
import { CourseStudent } from 'src/cours/model/coursStudent.model';

@Module({
  imports: [
    SequelizeModule.forFeature([Teacher, CourseStudent]),
    JwtModule.register({
      global: true,
      secret: jwtConstants.secret,
      signOptions: { expiresIn: '6h' },
    }),
  ],
  controllers: [TeacherController],
  providers: [TeacherService],
})
export class TeacherModule {}
