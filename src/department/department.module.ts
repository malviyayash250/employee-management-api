/*
https://docs.nestjs.com/modules
*/

import { Module } from '@nestjs/common';
import { DepartmentController } from './department.controller.js';
import { DepartmentService } from './department.service.js';
import { PrismaModule } from '../prisma/prisma.module.js';

@Module({
    imports: [PrismaModule],
    controllers: [DepartmentController],
    providers: [DepartmentService],
})
export class DepartmentModule {}
