import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { EmployeeService } from './employee.service.js';
import { CreateEmployeeDto } from './dto/employee.dto.js';

@Controller('employee')
export class EmployeeController {
    constructor(private employeeService: EmployeeService) {

    }
    @Get()
    getAllEmployees() {
        return this.employeeService.getAllEmployees();
    }
    @Get(':id')
    getEmployee(@Param('id') id: string) {
        return this.employeeService.getEmployeeById(id);
    }
    @Post()
    createEmployee(@Body() employeeData: CreateEmployeeDto) {
        return this.employeeService.createEmployee(employeeData);
    }
}
