/*
https://docs.nestjs.com/controllers#controllers
*/

import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { DepartmentService } from './department.service';
import { CreateDepartmentDto } from './dto/createDepartmentDto';
@Controller()
export class DepartmentController {
    constructor(private departmentService: DepartmentService) {}

    @Get()
    getAllDepartments() {
        return this.departmentService.getAllDepartments();
    }
    @Get(':id')
    getDepartment(@Param('id') id: string) {
        return this.departmentService.getDepartmentById(id);
    }
    @Post()
    createDepartment(@Body() departmentData: CreateDepartmentDto) {
        return this.departmentService.createDepartment(departmentData);
    }
}
