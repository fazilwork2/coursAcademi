import { BadRequestException, Injectable, Req, Res } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Student } from './model/student.model';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import * as cookieParser from 'cookie-parser';
import { CreateStudentDto } from './Dto/Create.Student.Dto';
import { LogintudentDto } from './Dto/login.Teacher.Dto';
import { Op } from 'sequelize';
import { AddStudentDto } from 'src/cours/dto/cours.addStudent.dto';
import { Cours } from 'src/cours/model/cours.model';
import { CoursModule } from 'src/cours/cours.module';
import { CourseStudent } from 'src/cours/model/coursStudent.model';

@Injectable()
export class StudentService {
  constructor(
    @InjectModel(Student) private studentmodel: typeof Student,
    @InjectModel(Cours) private courseModel:typeof Cours,
    @InjectModel(CourseStudent) private courseStudentModel:typeof CourseStudent,

    private jwtServise: JwtService,
  ) {}

  async getAllStudent(page: number, limit: number) {
  const offset = (page - 1) * limit;

  const { count, rows } = await this.studentmodel.findAndCountAll({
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

  async getAllStudentCount() {
    return await this.studentmodel.count();
  }

  async createstudent(
    createstudentDto: CreateStudentDto,
    photo: Express.Multer.File,
  ) {
    const { firstname, lastname, password, tel_number } = createstudentDto;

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

    const studentcreated = await this.studentmodel.create({
      firstname,
      lastname,
      password: hashPassword,
      tel_number,
      photo: photoPath,
    });

    return {
      message: 'student is created',
      studentcreated,
    };
  }

  async studentLogin(loginstudentDto: LogintudentDto, @Res() res) {
    const { tel_number, password } = loginstudentDto;

    const student = await this.studentmodel.findOne({
      where: { tel_number: `+${tel_number}` },
    });

    if (!student) {
      throw new BadRequestException('student not found');
    }

    const passwordChek = await bcrypt.compare(password, student.password);

    if (!passwordChek) {
      throw new BadRequestException('password is wrong');
    }

    await this.studentmodel.update(
      { studing: true },
      { where: { id: student.id } },
    );

    const payload = {
      id: student.id,
      firstname: student.firstname,
      lastname: student.lastname,
      tel_number,
      role:student.role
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

  async studentLogOut(@Res() res, @Req() req) {
    const token = req.cookies['acces_token'];
    const now = new Date();

    const student = this.jwtServise.decode(token);

    res.clearCookie('acces_token', {
      httpOnly: true,
      secure: false,
      sameSite: 'strict',
    });

    await this.studentmodel.update(
      { studing: false,studingEnd:now },
      { where: { id: student.id } },
    );

    return { message: 'log out' };
  }

  async studingEnd() {
    const now = new Date();

    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

  
    const endOfMonth = new Date(
      now.getFullYear(),
      now.getMonth() + 1,
      0,
      23,
      59,
      59,
    );

    const students = await this.studentmodel.findAll({
      where: {
        studingEnd: {
          [Op.between]: [startOfMonth, endOfMonth],
        },
      },
    });

    return { count: students.length, students };
  }


  async remoutStudent(addStudentDto: AddStudentDto) {
    const { studentId, courseId } = addStudentDto;
  
    const course = await this.courseModel.findByPk(courseId)
    const student = await this.studentmodel.findByPk(studentId);
  
    if (!student || !course) {
      throw new BadRequestException('Course or Student not found');
    }
  
  await course.$remove('students', student);  
    return { message: 'Student added to course' };
  }

async payForCourse(studentId: string, courseId: string) {
  const student = await this.studentmodel.findByPk(studentId);
  const course = await this.courseModel.findByPk(courseId);

  if (!student || !course) {
    throw new BadRequestException("Студент или курс не найден");
  }

  if (student.balanc >= +course.cost) {
    student.balanc -= +course.cost;
    student.paid = true;

    const now = new Date();
    student.paidtime = now; 
    student.paidtimeEnd = new Date(now.setMonth(now.getMonth() + 1)); 

    await student.save();


    await this.courseStudentModel.create({ coursId: course.id, studentId: student.id });

    return { message: "Оплата прошла успешно", student };
  } else {
    student.paid = false;
    await student.save();

    return { message: "Недостаточно средств", student };
  }
}

async getStatsForLastFiveMonths() {
    const now = new Date();
    const fiveMonthsAgo = new Date();
    fiveMonthsAgo.setMonth(now.getMonth() - 4); 

    const students = await this.studentmodel.findAll({
      where: {
        [Op.or]: [
          { createdAt: { [Op.between]: [fiveMonthsAgo, now] } },
          { studingEnd: { [Op.between]: [fiveMonthsAgo, now] } },
        ],
      },
      attributes: ['id', 'createdAt', 'studingEnd'],
    });

    const stats: Record<string, { came: number; left: number }> = {};

    for (let i = 0; i < 5; i++) {
      const date = new Date();
      date.setMonth(now.getMonth() - i);
      const key = `${date.getFullYear()}-${date.getMonth() + 1}`;
      stats[key] = { came: 0, left: 0 };
    }

    students.forEach((student) => {
      const createdKey = `${student.createdAt.getFullYear()}-${student.createdAt.getMonth() + 1}`;
      if (stats[createdKey]) {
        stats[createdKey].came += 1;
      }

      if (student.studingEnd) {
        const endDate = new Date(student.studingEnd);
        const endKey = `${endDate.getFullYear()}-${endDate.getMonth() + 1}`;
        if (stats[endKey]) {
          stats[endKey].left += 1;
        }
      }
    });

    const result = Object.keys(stats)
      .sort((a, b) => new Date(a).getTime() - new Date(b).getTime())
      .map((key) => ({
        month: key,
        came: stats[key].came,
        left: stats[key].left,
      }));

    return { message: 'Stats collected', data: result };
  }
}




  



