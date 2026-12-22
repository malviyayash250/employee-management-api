import { Injectable } from '@nestjs/common';
import { orderByField } from '@prisma/orm-postgres/orm-client';
import { CreateEmployeeDto } from './dto/employee.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { PaginationOptions } from './interfaces/pagination.interface.js';

@Injectable()
export class EmployeeService {
  constructor(private readonly prismaService: PrismaService) {}

  getAllEmployees(paginationOptions: PaginationOptions) {
    const { page, limit, sortBy, sortOrder } = paginationOptions;
    const employees = this.prismaService.client.orm.public.Employee;
    const offset = (Number(page) - 1) * Number(limit);

    if (sortBy && sortOrder) {
      const sortField = sortBy === 'name' ? 'firstName' : sortBy;

      return employees
        .orderBy(
          orderByField(employees, sortField, sortOrder, [
            'id',
            'firstName',
            'email',
          ]),
        )
        .offset(offset)
        .limit(limit)
        .all();
    }

    return employees.offset(offset).limit(limit).all();
  }

  getEmployeeById(id: string) {
    return this.prismaService.client.orm.public.Employee.first({ id });
  }

  createEmployee(employeeDto: CreateEmployeeDto) {
    return this.prismaService.client.orm.public.Employee.create(employeeDto);
  }
  updateEmployee(id: string, employeeDto: CreateEmployeeDto) {
    return this.prismaService.client.orm.public.Employee.where({ id }).updateFirst(employeeDto );
  }
  deleteEmployee(id: string) {
    return this.prismaService.client.orm.public.Employee
    .where({ id })
    .deleteFirst();
  }
}
