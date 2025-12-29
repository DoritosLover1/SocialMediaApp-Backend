import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUser } from './entity/create-user.entity';

@Injectable()
export class UsersService {
  constructor(private prismaService: PrismaService) {}

  async count() {
    return this.prismaService.client.user.count();
  }

  async createUser(createUser: CreateUser) {
    return this.prismaService.client.user.create({
      data: {
        image: createUser.image ? Buffer.from(createUser.image) : null,
        firstName: createUser.firstName,
        lastName: createUser.lastName,
        age: createUser.age,
        email: createUser.email,
        passwordHash: createUser.passwordHash,
        role: createUser.role,
        createdAt: createUser.createdAt,
        updatedAt: createUser.updatedAt,
      },
    });
  }
}
