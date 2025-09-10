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
import { TeacherService } from './teacher.service';
import { CreateTeacherDto } from './Dto/Create.Teacher.Dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { LoginTeacherDto } from './Dto/login.Teacher.Dto';
import { AuthGuard } from '../auth.guard';

@Controller('Teacher')
export class TeacherController {
  constructor(private readonly teacherService: TeacherService) {}

  @Post('create')
  @UseInterceptors(
    FileInterceptor('photo', {
      storage: diskStorage({
        destination: './uploads/teachers',
        filename: (req, file, callback) => {
          const uniqueSuffix =
            Date.now() + '-' + Math.round(Math.random() * 1e9);
          callback(null, uniqueSuffix + extname(file.originalname));
        },
      }),
    }),
  )
  createTeacher(
    @Body() Dto: CreateTeacherDto,
    @UploadedFile() photo: Express.Multer.File,
  ) {
    return this.teacherService.createTeacher(Dto, photo);
  }

  @Post('login')
  teacherLogin(@Body() Dto: LoginTeacherDto, @Res() res) {
    return this.teacherService.teacherLogin(Dto, res);
  }

  @UseGuards(AuthGuard)
  @Post('logout')
  teacherLogOut(@Res({ passthrough: true }) res: Response,@Req() req) {
    return this.teacherService.teacherLogOut(res,req);
  }

 @Get('getAllTeacher')
  async getAllTeacher(
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10,
  ) {
    return this.teacherService.getAllTeacher(Number(page), Number(limit));
  }

  @Get("getAllcount")
  getAllCount(){
    return this.teacherService.getAllCount()
  }
}
