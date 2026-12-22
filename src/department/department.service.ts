/*
https://docs.nestjs.com/providers#services
*/

import { Injectable } from '@nestjs/common';
import { CreateDepartmentDto } from './dto/createDepartmentDto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class DepartmentService {
    constructor(private prismaService: PrismaService) {}

    getAllDepartments() {
        return this.prismaService.client.orm.public.Department.all();
    }
    getDepartmentById(id: string) {
        return this.prismaService.client.orm.public.Department.first({ id });
    }
    createDepartment(departmentData: CreateDepartmentDto) {
        return this.prismaService.client.orm.public.Department.create(departmentData);
    }
 }
