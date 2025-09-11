import { Body, Controller, Get, Post, Query, UseGuards } from '@nestjs/common';
import { CoursService } from './cours.service';
import { CourseCreateDto } from './dto/course.Create.Dto';
import { AddStudentDto } from './dto/cours.addStudent.dto';
import { FindeCurseDto } from './dto/cours.find.cours';
import { Roles } from 'src/roles/decorators';
import { AuthGuard } from 'src/auth.guard';
import { RolesGuard } from 'src/roles/RolesGuard';

@Controller("cours")
export class CoursController {
  constructor(private readonly coursService: CoursService) {}
  @UseGuards(AuthGuard, RolesGuard)
@Roles('admin')
 @Get('getAll')
  async getAllTeacher(
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10,
  ) {
    return this.coursService.gatAllCourse(Number(page), Number(limit));
  }

  @Post("createCours")
  @UseGuards(AuthGuard, RolesGuard)
@Roles('admin')
  createCours(@Body()courseCreateDto:CourseCreateDto){
    return this.coursService.createCours(courseCreateDto)
  }


  @Get("GatAllcount")
  @UseGuards(AuthGuard, RolesGuard)
@Roles('admin')
  gatAllCoursecount(){
    return this.coursService.gatAllCourseCount()
  }


  @Post("addStudent")
  @UseGuards(AuthGuard, RolesGuard)
@Roles('admin')
  addStudentToCourse(@Body()AddStudentDto:AddStudentDto){
    return this.coursService.addStudent(AddStudentDto)
  }

  @Post("findeCurse")
  @UseGuards(AuthGuard, RolesGuard)
@Roles('admin')
  getCourseWithStudents(@Body()findeCurseDto:FindeCurseDto){
    return this.coursService.getCourseWithStudents(findeCurseDto)
  }

}
