import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}
  findAll() {
    const users = this.prisma.user.findMany();
    return users;
  }

  findOne(id: string) {
    const user = this.prisma.user.findUnique({
      where: { id },
    });
    return user;
  }
}
