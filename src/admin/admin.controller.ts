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


@Controller('admin')
export class AdminController {
  constructor(private readonly adminService: adminService) {}

  @Post('create')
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
  adminLogin(@Body() Dto: LoginAdminDto, @Res() res) {
    return this.adminService.adminLogin(Dto, res);
  }

  @UseGuards(AuthGuard)
  @Post('logout')
  adminLogOut(@Res({ passthrough: true }) res: Response,@Req() req) {
    return this.adminService.adminLogOut(res,req);
  }

 @Get('getAlladmin')
  async getAlladmin(
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10,
  ) {
    return this.adminService.getAlladmin(Number(page), Number(limit));
  }

  @Get("getAllcount")
  getAllCount(){
    return this.adminService.getAllCount()
  }
}
