import { Body, Controller, Get, Param, Post,Put,Delete,Query } from '@nestjs/common';
import { EmployeeService } from './employee.service.js';
import { CreateEmployeeDto } from './dto/employee.dto.js';
import type { PaginationOptions } from './interfaces/pagination.interface.js';

@Controller('employee')
export class EmployeeController {
    constructor(private employeeService: EmployeeService) {

    }
    @Get()
    getAllEmployees(@Query() paginationOptions: PaginationOptions) {
        return this.employeeService.getAllEmployees(paginationOptions);
    }
    @Get(':id')
    getEmployee(@Param('id') id: string) {
        return this.employeeService.getEmployeeById(id);
    }
    @Post()
    createEmployee(@Body() employeeData: CreateEmployeeDto) {
        return this.employeeService.createEmployee(employeeData);
    }
    @Put(':id')
    updateEmployee(@Param('id') id: string, @Body() employeeData: CreateEmployeeDto) {
        return this.employeeService.updateEmployee(id, employeeData);
    }
    @Delete(':id')
    deleteEmployee(@Param('id') id: string) {
        return this.employeeService.deleteEmployee(id);
    }

}
