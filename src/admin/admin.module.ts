import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { AdminController } from './admin.controller';
import { adminService } from './admin.service';
import { Admin } from './model/teacher.model';

@Module({
  imports: [SequelizeModule.forFeature([Admin])],
  controllers: [AdminController],
  providers: [adminService],
  exports: [adminService],
})
export class AdminModule {}
