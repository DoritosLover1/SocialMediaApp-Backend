import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UsersService {
  constructor(private prismaService: PrismaService) {}

  async count() {
    return this.prismaService.client.user.count();
  }

  async createUser() {
    return this.prismaService.client.user.create();
  }
}
