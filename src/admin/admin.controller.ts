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
import { adminService } from './admin.service';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { AuthGuard } from '../auth.guard';
import { CreateAdminDto } from './Dto/Create.admin.Dto';
import { LoginAdminDto } from './Dto/login.admin.Dto';
import { ApiTags, ApiOperation, ApiResponse, ApiConsumes, ApiBody } from '@nestjs/swagger';

@ApiTags('Admin') // Группа эндпоинтов для Swagger
@Controller('admin')
export class AdminController {
  constructor(private readonly adminService: adminService) {}

  @Post('create')
  @ApiOperation({ summary: 'Создать нового админа' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    description: 'Данные для создания админа',
    type: CreateAdminDto,
  })
  @ApiResponse({ status: 201, description: 'Админ успешно создан' })
  @ApiResponse({ status: 400, description: 'Ошибка при создании' })
  @UseInterceptors(
    FileInterceptor('photo', {
      storage: diskStorage({
        destination: './uploads/admins',
        filename: (req, file, callback) => {
          const uniqueSuffix =
            Date.now() + '-' + Math.round(Math.random() * 1e9);
          callback(null, uniqueSuffix + extname(file.originalname));
        },
      }),
    }),
  )
  createadmin(
    @Body() Dto: CreateAdminDto,
    @UploadedFile() photo: Express.Multer.File,
  ) {
    return this.adminService.createadmin(Dto, photo);
  }

  @Post('login')
  @ApiOperation({ summary: 'Логин админа' })
  @ApiBody({ type: LoginAdminDto })
  @ApiResponse({ status: 200, description: 'Успешный вход' })
  @ApiResponse({ status: 401, description: 'Неверные данные' })
  adminLogin(@Body() Dto: LoginAdminDto, @Res() res) {
    return this.adminService.adminLogin(Dto, res);
  }

  @UseGuards(AuthGuard)
  @Post('logout')
  @ApiOperation({ summary: 'Выход админа (по токену)' })
  @ApiResponse({ status: 200, description: 'Вы успешно вышли' })
  adminLogOut(@Res({ passthrough: true }) res: Response, @Req() req) {
    return this.adminService.adminLogOut(res, req);
  }

  @Get('getAlladmin')
  @ApiOperation({ summary: 'Получить список админов' })
  @ApiResponse({ status: 200, description: 'Список админов' })
  async getAlladmin(
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10,
  ) {
    return this.adminService.getAlladmin(Number(page), Number(limit));
  }

  @Get('getAllcount')
  @ApiOperation({ summary: 'Получить общее количество админов' })
  @ApiResponse({ status: 200, description: 'Количество админов' })
  getAllCount() {
    return this.adminService.getAllCount();
  }
}
