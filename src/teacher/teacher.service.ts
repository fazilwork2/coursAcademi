import { BadRequestException, Injectable, Req, Res } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Teacher } from './model/teacher.model';
import { CreateTeacherDto } from './Dto/Create.Teacher.Dto';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { LoginTeacherDto } from './Dto/login.Teacher.Dto';
import { CourseStudent } from 'src/cours/model/coursStudent.model';
import { Student } from 'src/student/model/student.model';
import {MarkAttendanceDto } from './Dto/teacher.markAttendance';

@Injectable()
export class TeacherService {
  constructor(
    @InjectModel(Teacher) private teachermodel: typeof Teacher,
    @InjectModel(CourseStudent) private сourseStudentmodel :typeof CourseStudent,
    private jwtServise: JwtService,
  ) {}

  async createTeacher(
    createTeacherDto: CreateTeacherDto,
    photo: Express.Multer.File,
  ) {
    const { firstname, lastname, password, tel_number } = createTeacherDto;

    if (!process.env.BCRYPTO_SALT) {
      throw new BadRequestException(
        'BCRYPTO_SALT is not defined in environment variables',
      );
    }

    const hashPassword = await bcrypt.hash(password, +process.env.BCRYPTO_SALT);

    let photoPath: string | null = null;
    if (photo) {
      photoPath = photo.path;
    }

    const Teachercreated = await this.teachermodel.create({
      firstname,
      lastname,
      password: hashPassword,
      tel_number,
      photo: photoPath,
    });

    return {
      message: 'techer is created',
      Teachercreated,
    };
  }

  async teacherLogin(loginTeacherDto: LoginTeacherDto, @Res() res) {
    const { tel_number, password } = loginTeacherDto;

    const teacher = await this.teachermodel.findOne({
      where: { tel_number: tel_number },
    });

    if (!teacher) {
      throw new BadRequestException();
    }

    const passwordChek = await bcrypt.compare(password, teacher.password);

    if (!passwordChek) {
      throw new BadRequestException('password is wrong');
    }

    await this.teachermodel.update(
      { work: true },
      { where: { id: teacher.id } },
    );

const payload = {
  id: teacher.id,
  firstname: teacher.firstname,
  lastname: teacher.lastname,
  tel_number: teacher.tel_number,
  role: teacher.role
};


    const acces_token = await this.jwtServise.signAsync(payload);

    res.cookie('acces_token', acces_token, {
      httpOnly: true,
      secure: false,
      maxAge: 1000 * 60 * 60,
    });

    return res.json({
      message: 'all work',
      acces_token,
    });
  }

  async teacherLogOut(@Res() res, @Req() req) {
    const token = req.cookies['acces_token'];

    const teacher = this.jwtServise.decode(token);

    res.clearCookie('acces_token', {
      httpOnly: true,
      secure: false,
      sameSite: 'strict',
    });

    await this.teachermodel.update(
      { work: false },
      { where: { tel_number: teacher.tel_number } },
    );

    return { message: 'log out' };
  }

async getAllTeacher(page: number, limit: number) {
  const offset = (page - 1) * limit;

  const { count, rows } = await this.teachermodel.findAndCountAll({
    limit,
    offset,
    order: [['createdAt', 'DESC']], 
    attributes: { exclude: ['password'] }, 
  });

  return {
    message: 'finded teachers',
    total: count,
    page,                        
    lastPage: Math.ceil(count / limit), 
    teachers: rows,              
  };
}

  async getAllCount() {
    return await this.teachermodel.count();
  }

  async markAttendance(markAttendanceDto:MarkAttendanceDto) {
    const {courseId,studentId,arrived} = markAttendanceDto 
    const courseStudent = await this.сourseStudentmodel.findOne({
      where: { coursId: courseId, studentId },
    });

    if (!courseStudent) {
      throw new BadRequestException('Student not found in this course');
    }

    courseStudent.arrived = arrived;
    courseStudent.lastMarked = new Date();
    await courseStudent.save();

    return { message: 'Attendance marked', courseStudent };
  }
}
