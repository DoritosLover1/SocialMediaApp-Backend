import { Like, Message, Post, Role } from '@prisma/client';

export class CreateUserDto {
  image?: Uint8Array;
  firstName: string;
  lastName: string;
  age: number;
  email: string;
  passwordHash: string;
  role: Role;
  posts?: Post[];
  comments?: Comment[];
  likes?: Like[];
  sentMsgs?: Message[];
  receivedMsgs?: Message[];
  createdAt: Date;
  updatedAt: Date;
}
