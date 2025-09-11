import {
  Body,
  Controller,
  Get,
  Post,
  Query,
  Req,
  Res,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';

import { CreateStudentDto } from './Dto/Create.Student.Dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { StudentService } from './student.service';
import { LogintudentDto } from './Dto/login.Teacher.Dto';
import { AuthGuard } from 'src/auth.guard';
import { AddStudentDto } from 'src/cours/dto/cours.addStudent.dto';
import { RolesGuard } from 'src/roles/RolesGuard';
import { Roles } from 'src/roles/decorators';


@Controller('Student')
export class StudentController {
  constructor(private readonly StudentService: StudentService) {}

  @Post('create')
  @UseGuards(AuthGuard, RolesGuard)
@Roles('admin')
  @UseInterceptors(
    FileInterceptor('photo', {
      storage: diskStorage({
        destination: './uploads/Students',
        filename: (req, file, callback) => {
          const uniqueSuffix =
            Date.now() + '-' + Math.round(Math.random() * 1e9);
          callback(null, uniqueSuffix + extname(file.originalname));
        },
      }),
    }),
  )
  createStudent(
    @Body() Dto: CreateStudentDto,
    @UploadedFile() photo: Express.Multer.File,
  ) {
    return this.StudentService.createstudent(Dto, photo);
  }

  @Post('login')

  StudentLogin(@Body() Dto: LogintudentDto, @Res() res) {
    return this.StudentService.studentLogin(Dto, res);
  }

  @UseGuards(AuthGuard)
  @Post('logout')
  StudentLogout(@Res({ passthrough: true }) res: Response,@Req() req) {
    return this.StudentService.studentLogOut(res,req);
  }

 @Get('getAll')
 @UseGuards(AuthGuard, RolesGuard)
@Roles('admin')
  async getAllTeacher(
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10,
  ) {
    return this.StudentService.getAllStudent(Number(page), Number(limit));
  }

  @Get("getAllCount")
  @UseGuards(AuthGuard, RolesGuard)
@Roles('admin')
  getAllStudentCount(){
    return this.StudentService.getAllStudentCount()
  }

  @Get("countEnded")
  @UseGuards(AuthGuard, RolesGuard)
@Roles('admin')
  studingEnd(){
    return this.StudentService.studingEnd()
  }

  @Post("outTheCours")
  @UseGuards(AuthGuard, RolesGuard)
@Roles('admin')
  remoutStudent(@Body() AddStudentDto:AddStudentDto){
    return this.StudentService.remoutStudent(AddStudentDto)
  }

  @Get("mothInStatik")
  @UseGuards(AuthGuard, RolesGuard)
@Roles('admin')
  getcomeLeaveInMonth(){
    return this.StudentService.getStatsForLastFiveMonths()
  }
}
