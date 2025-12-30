import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUser } from './entity/create-user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import * as bcrypt from 'bcrypt';

export type User = any;
@Injectable()
export class UsersService {
  constructor(private prismaService: PrismaService) {}

  async count() {
    return this.prismaService.client.user.count();
  }

  async createUser(createUser: CreateUser) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access
    const hashedPassword: string = await bcrypt.hash(
      createUser.passwordHash,
      10,
    );
    return this.prismaService.client.user.create({
      data: {
        image: createUser.image ? Buffer.from(createUser.image) : null,
        firstName: createUser.firstName,
        lastName: createUser.lastName,
        age: createUser.age,
        email: createUser.email,
        passwordHash: hashedPassword,
        role: createUser.role,
        createdAt: createUser.createdAt,
        updatedAt: createUser.updatedAt,
      },
    });
  }

  async getByEmail(email: string): Promise<CreateUserDto | null> {
    const user = await this.prismaService.client.user.findUnique({
      where: {
        email,
      },
    });
    if (!user) return null;
    return {
      image: user.image ? new Uint8Array(user.image) : undefined,
      firstName: user.firstName,
      lastName: user.lastName,
      age: user.age ? user.age : 0,
      email: user.email,
      passwordHash: user.passwordHash,
      role: user.role,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }

  async getUserById(id: string): Promise<CreateUserDto | null> {
    const user = await this.prismaService.client.user.findUnique({
      where: {
        id,
      },
    });
    if (!user) return null;

    return {
      image: user.image ? new Uint8Array(user.image) : undefined,
      firstName: user.firstName,
      lastName: user.lastName,
      age: user.age ? user.age : 0,
      email: user.email,
      passwordHash: user.passwordHash,
      role: user.role,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }
}
