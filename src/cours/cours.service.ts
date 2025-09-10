import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Cours } from './model/cours.model';
import { CourseCreateDto } from './dto/course.Create.Dto';
import { AddStudentDto } from './dto/cours.addStudent.dto';
import { Student } from 'src/student/model/student.model';
import { FindeCurseDto } from './dto/cours.find.cours';

@Injectable()
export class CoursService {
  constructor(
    @InjectModel(Cours) private coursmodel: typeof Cours,
    @InjectModel(Student) private studentModel: typeof Student,
  ) {}

  async gatAllCourse(page: number, limit: number) {
  const offset = (page - 1) * limit;

  const { count, rows } = await this.coursmodel.findAndCountAll({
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

  async gatAllCourseCount() {
    return await this.coursmodel.count();
  }

  async createCours(courseCreateDto: CourseCreateDto) {
    const { title, timeOnday, timeOnWeek, cost ,timeToEnd,timeToStart} = courseCreateDto;    

    const existCours = await this.coursmodel.findOne({
      where: { title: title },
    });

    if (existCours) {
      throw new BadRequestException("cours already exist");
    }

    const cours = await this.coursmodel.create({
      title,
      timeOnday,
      timeOnWeek,
      cost,
      timeToEnd,
      timeToStart
    });

    return cours;
  }

async addStudent(addStudentDto: AddStudentDto) {
  const { studentId, courseId } = addStudentDto;

  const course = await this.coursmodel.findByPk(courseId);
  const student = await this.studentModel.findByPk(studentId);

  if (!student || !course) {
    throw new BadRequestException('Course or Student not found');
  }

  await course.$add('students', student);

  return { message: 'Student added to course' };
}
async getCourseWithStudents(findeCurseDto:FindeCurseDto) {
  console.log("lama");
  
  const {courseId} = findeCurseDto
  const course = await this.coursmodel.findOne({
  where: { id: courseId },
  include: [
    {
      model: Student,
      attributes: { exclude: ['password'] },
      through: { attributes: [] },         
    },
  ],
});
  
  if (!course) {
    throw new BadRequestException('Course not found');
  }

  return {message:"good finded",course};
}
}
