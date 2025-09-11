import { BadRequestException, Injectable, Req, Res } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { CourseStudent } from 'src/cours/model/coursStudent.model';
import { Student } from 'src/student/model/student.model';
import { Admin } from './model/teacher.model';
import { CreateAdminDto } from './Dto/Create.admin.Dto';
import { LoginAdminDto } from './Dto/login.admin.Dto';

@Injectable()
export class adminService {
  constructor(
    @InjectModel(Admin) private adminmodel: typeof Admin,
    private jwtServise: JwtService,
  ) {}

  async createadmin(
    createadminDto: CreateAdminDto,
    photo: Express.Multer.File,
  ) {
    const { firstname, lastname, password, tel_number } = createadminDto;

        const numexist = await this.adminmodel.findOne({where:{tel_number}})
    
        
        if (numexist) {
          throw new BadRequestException()
        }

    if (!process.env.BCRYPTO_SALT) {
      throw new BadRequestException(
        'BCRYPTO_SALT is not defined in environment variables',
      );
    }

    const hashPassword = await bcrypt.hash(password, +process.env.BCRYPTO_SALT);

    let photoPath: string | null = null;
    if (photo) {
      photoPath = photo.path;
    }

    const admincreated = await this.adminmodel.create({
      firstname,
      lastname,
      password: hashPassword,
      tel_number,
      photo: photoPath,
      role:"admin"
    });

    return {
      message: 'techer is created',
      admincreated,
    };
  }

  async adminLogin(loginadminDto: LoginAdminDto, @Res() res) {
    const { tel_number, password } = loginadminDto;

    const admin = await this.adminmodel.findOne({
      where: { tel_number: tel_number },
    });

    if (!admin) {
      throw new BadRequestException();
    }

    const passwordChek = await bcrypt.compare(password, admin.password);

    if (!passwordChek) {
      throw new BadRequestException('password is wrong');
    }

    await this.adminmodel.update(
      { work: true },
      { where: { id: admin.id } },
    );

    const payload = {
      firstname: admin.firstname,
      lastname: admin.lastname,
      tel_number,
      role:admin.role
    };

    const acces_token = await this.jwtServise.signAsync(payload);

    res.cookie('acces_token', acces_token, {
      httpOnly: true,
      secure: false,
      maxAge: 1000 * 60 * 60,
    });

    return res.json({
      message: 'all work',
      acces_token,
    });
  }

  async adminLogOut(@Res() res, @Req() req) {
    const token = req.cookies['acces_token'];

    const admin = this.jwtServise.decode(token);

    res.clearCookie('acces_token', {
      httpOnly: true,
      secure: false,
      sameSite: 'strict',
    });

    await this.adminmodel.update(
      { work: false },
      { where: { tel_number: admin.tel_number } },
    );

    return { message: 'log out' };
  }

async getAlladmin(page: number, limit: number) {
  const offset = (page - 1) * limit;

  const { count, rows } = await this.adminmodel.findAndCountAll({
    limit,
    offset,
    order: [['createdAt', 'DESC']], 
    attributes: { exclude: ['password'] }, 
  });

  return {
    message: 'finded admins',
    total: count,
    page,                        
    lastPage: Math.ceil(count / limit), 
    admins: rows,              
  };
}

  async getAllCount() {
    return await this.adminmodel.count();
  }

}
