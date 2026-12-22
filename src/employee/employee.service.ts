import { Injectable } from '@nestjs/common';
import { CreateEmployeeDto } from './dto/employee.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class EmployeeService {
  constructor(private readonly prismaService: PrismaService) {}

  getAllEmployees() {
    return this.prismaService.client.orm.public.Employee.all();
  }

  getEmployeeById(id: string) {
    return this.prismaService.client.orm.public.Employee.first({ id });
  }

  createEmployee(employeeDto: CreateEmployeeDto) {
    return this.prismaService.client.orm.public.Employee.create(employeeDto);
  }
}
