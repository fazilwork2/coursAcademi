import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { CoursService } from './cours.service';
import { CourseCreateDto } from './dto/course.Create.Dto';
import { AddStudentDto } from './dto/cours.addStudent.dto';
import { FindeCurseDto } from './dto/cours.find.cours';

@Controller("cours")
export class CoursController {
  constructor(private readonly coursService: CoursService) {}
 @Get('getAll')
  async getAllTeacher(
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10,
  ) {
    return this.coursService.gatAllCourse(Number(page), Number(limit));
  }

  @Post("createCours")
  createCours(@Body()courseCreateDto:CourseCreateDto){
    return this.coursService.createCours(courseCreateDto)
  }


  @Get("GatAllcount")
  gatAllCoursecount(){
    return this.coursService.gatAllCourseCount()
  }


  @Post("addStudent")
  addStudentToCourse(@Body()AddStudentDto:AddStudentDto){
    return this.coursService.addStudent(AddStudentDto)
  }

  @Post("findeCurse")
  getCourseWithStudents(@Body()findeCurseDto:FindeCurseDto){
    return this.coursService.getCourseWithStudents(findeCurseDto)
  }

}
