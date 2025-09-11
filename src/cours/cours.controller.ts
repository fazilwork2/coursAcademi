import { Body, Controller, Get, Post, Query, UseGuards } from '@nestjs/common';
import { CoursService } from './cours.service';
import { CourseCreateDto } from './dto/course.Create.Dto';
import { AddStudentDto } from './dto/cours.addStudent.dto';
import { FindeCurseDto } from './dto/cours.find.cours';
import { Roles } from 'src/roles/decorators';
import { AuthGuard } from 'src/auth.guard';
import { RolesGuard } from 'src/roles/RolesGuard';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiBody, ApiQuery } from '@nestjs/swagger';

@ApiTags('Courses') // Группа эндпоинтов
@ApiBearerAuth() // Показывает, что нужен токен
@Controller("cours")
export class CoursController {
  constructor(private readonly coursService: CoursService) {}

  @UseGuards(AuthGuard, RolesGuard)
  @Roles('admin')
  @Get('getAll')
  @ApiOperation({ summary: 'Получить список всех курсов (только админ)' })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  @ApiResponse({ status: 200, description: 'Список курсов' })
  async getAllTeacher(
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10,
  ) {
    return this.coursService.gatAllCourse(Number(page), Number(limit));
  }

  @Post("createCours")
  @UseGuards(AuthGuard, RolesGuard)
  @Roles('admin')
  @ApiOperation({ summary: 'Создать новый курс (только админ)' })
  @ApiBody({ type: CourseCreateDto })
  @ApiResponse({ status: 201, description: 'Курс создан' })
  createCours(@Body() courseCreateDto: CourseCreateDto) {
    return this.coursService.createCours(courseCreateDto);
  }

  @Get("GatAllcount")
  @UseGuards(AuthGuard, RolesGuard)
  @Roles('admin')
  @ApiOperation({ summary: 'Получить общее количество курсов (только админ)' })
  @ApiResponse({ status: 200, description: 'Количество курсов' })
  gatAllCoursecount() {
    return this.coursService.gatAllCourseCount();
  }

  @Post("addStudent")
  @UseGuards(AuthGuard, RolesGuard)
  @Roles('admin')
  @ApiOperation({ summary: 'Добавить студента в курс (только админ)' })
  @ApiBody({ type: AddStudentDto })
  @ApiResponse({ status: 201, description: 'Студент добавлен в курс' })
  addStudentToCourse(@Body() addStudentDto: AddStudentDto) {
    return this.coursService.addStudent(addStudentDto);
  }

  @Post("findeCurse")
  @UseGuards(AuthGuard, RolesGuard)
  @Roles('admin')
  @ApiOperation({ summary: 'Найти курс с привязанными студентами (только админ)' })
  @ApiBody({ type: FindeCurseDto })
  @ApiResponse({ status: 200, description: 'Курс со студентами' })
  getCourseWithStudents(@Body() findeCurseDto: FindeCurseDto) {
    return this.coursService.getCourseWithStudents(findeCurseDto);
  }
}
