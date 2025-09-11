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
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';

@ApiTags('Student')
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
  @ApiOperation({ summary: 'Создать студента' })
  @ApiResponse({ status: 201, description: 'Студент успешно создан' })
  @ApiBearerAuth()
  createStudent(
    @Body() Dto: CreateStudentDto,
    @UploadedFile() photo: Express.Multer.File,
  ) {
    return this.StudentService.createstudent(Dto, photo);
  }

  @Post('login')
  @ApiOperation({ summary: 'Вход студента' })
  @ApiResponse({ status: 200, description: 'Успешный вход' })
  StudentLogin(@Body() Dto: LogintudentDto, @Res() res) {
    return this.StudentService.studentLogin(Dto, res);
  }

  @UseGuards(AuthGuard)
  @Post('logout')
  @ApiOperation({ summary: 'Выход студента' })
  @ApiResponse({ status: 200, description: 'Успешный выход' })
  @ApiBearerAuth()
  StudentLogout(@Res({ passthrough: true }) res: Response, @Req() req) {
    return this.StudentService.studentLogOut(res, req);
  }

  @Get('getAll')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles('admin')
  @ApiOperation({ summary: 'Получить всех студентов' })
  @ApiResponse({ status: 200, description: 'Список студентов' })
  @ApiBearerAuth()
  async getAllTeacher(
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10,
  ) {
    return this.StudentService.getAllStudent(Number(page), Number(limit));
  }

  @Get('getAllCount')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles('admin')
  @ApiOperation({ summary: 'Количество студентов' })
  @ApiResponse({ status: 200, description: 'Количество студентов' })
  @ApiBearerAuth()
  getAllStudentCount() {
    return this.StudentService.getAllStudentCount();
  }

  @Get('countEnded')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles('admin')
  @ApiOperation({ summary: 'Количество закончивших обучение' })
  @ApiResponse({ status: 200, description: 'Количество закончивших' })
  @ApiBearerAuth()
  studingEnd() {
    return this.StudentService.studingEnd();
  }

  @Post('outTheCours')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles('admin')
  @ApiOperation({ summary: 'Удалить студента с курса' })
  @ApiResponse({ status: 200, description: 'Студент удалён с курса' })
  @ApiBearerAuth()
  remoutStudent(@Body() AddStudentDto: AddStudentDto) {
    return this.StudentService.remoutStudent(AddStudentDto);
  }

  @Get('mothInStatik')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles('admin')
  @ApiOperation({ summary: 'Статистика посещений за последние 5 месяцев' })
  @ApiResponse({ status: 200, description: 'Статистика получена' })
  @ApiBearerAuth()
  getcomeLeaveInMonth() {
    return this.StudentService.getStatsForLastFiveMonths();
  }
}
