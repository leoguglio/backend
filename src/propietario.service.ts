import { Injectable } from '@nestjs/common';
import { PrismaClient } from '../generated/prisma-client';
import { CreatePropietarioInput } from './dto/create-propietario.input';

@Injectable()
export class PropietarioService {
  private prisma = new PrismaClient();

  async findAll() {
    return this.prisma.propietario.findMany();
  }

  async create(createPropietarioInput: CreatePropietarioInput) {
    return this.prisma.propietario.create({ data: createPropietarioInput });
  }
}
