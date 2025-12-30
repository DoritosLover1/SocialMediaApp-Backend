import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUser } from './entity/create-user.entity';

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

  @Post('create-user')
  async createUser(@Body() createUser: CreateUser) {
    return {
      create: await this.usersService.createUser(createUser),
    };
  }

  //This is for testing. IT WILL NOT BE CONTAINTED IN THE PRODUCTION
  @Get('get-by-id')
  async getUserById(@Query('id') id: string) {
    return {
      getUserById: await this.usersService.getUserById(id),
    };
  }
}
