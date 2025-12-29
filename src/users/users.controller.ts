import { Controller, Get } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('count')
  async count() {
    console.log('COUNT ENDPOINT HIT');
    return {
      count: await this.usersService.count(),
    };
  }
}
