/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from 'src/users/users.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(private usersService: UsersService) {}

  async signIn(email: string, password: string): Promise<any> {
    const user = await this.usersService.getByEmail(email);
    if (!user) {
      throw new UnauthorizedException('Wrong credentials');
    }
    if (await bcrypt.compare(password, user?.passwordHash)) {
      throw new UnauthorizedException('Wrong credentials');
    }
    return { message: 'Login Successful', user };
  }
}
