import {
    IsNotEmpty,
    IsString,
    IsUUID,
} from 'class-validator';

export class CreateDepartmentDto {

    @IsUUID()
    departmentId: string;

    @IsString()
    @IsNotEmpty()
    name: string
}