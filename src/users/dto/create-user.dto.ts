import { Like, Message, Post, Role } from '@prisma/client';
import {
  Length,
  IsEmail,
  Min,
  Max,
  IsDate,
  IsEmpty,
  IsAlpha,
  IsAscii,
  IsDecimal,
  IsHash,
} from 'class-validator';

export class CreateUserDto {
  image?: Uint8Array;

  @IsAlpha()
  @IsAscii()
  @IsEmpty({
    message: 'You cannot let first-name empty',
  })
  @Length(3, 40, {
    message:
      'Your first-name: $value. Otherwise, must be between $constraint1 and $constraint2 characters',
  })
  firstName: string;

  @IsAlpha()
  @IsAscii()
  @IsEmpty({
    message: 'You cannot let last-name empty',
  })
  @Length(3, 40, {
    message:
      'Your last-name: $value. Otherwise, must be between $constraint1 and $constraint2 characters',
  })
  lastName: string;

  @IsEmpty({
    message: 'You cannot let age empty',
  })
  @IsDecimal()
  @Min(18)
  @Max(60)
  age: number;

  @IsAscii()
  @IsEmail()
  email: string;

  @IsHash('tiger192')
  passwordHash: string;

  role: Role;
  posts?: Post[];
  comments?: Comment[];
  likes?: Like[];
  sentMsgs?: Message[];
  receivedMsgs?: Message[];

  @IsDate()
  createdAt: Date;

  @IsDate()
  updatedAt: Date;
}
