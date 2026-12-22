import { Test, TestingModule } from '@nestjs/testing';
import { EmployeeService } from './employee.service';
import { PrismaService } from '../prisma/prisma.service';

describe('EmployeeService', () => {
  let service: EmployeeService;
  let createEmployee: jest.Mock;
  let getEmployees: jest.Mock;
  let getEmployee: jest.Mock;

  beforeEach(async () => {
    createEmployee = jest.fn();
    getEmployees = jest.fn();
    getEmployee = jest.fn();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        EmployeeService,
        {
          provide: PrismaService,
          useValue: {
            client: {
              orm: {
                public: {
                  Employee: {
                    create: createEmployee,
                    all: getEmployees,
                    first: getEmployee,
                  },
                },
              },
            },
          },
        },
      ],
    }).compile();

    service = module.get<EmployeeService>(EmployeeService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('creates an employee in the database and returns the inserted row', async () => {
    const employee = {
      id: '550e8400-e29b-41d4-a716-446655440000',
      firstName: 'Ada',
      lastName: 'Lovelace',
      email: 'ada@example.com',
      salary: 120000,
      departmentId: '550e8400-e29b-41d4-a716-446655440001',
    };
    const input = {
      firstName: employee.firstName,
      lastName: employee.lastName,
      email: employee.email,
      salary: employee.salary,
      departmentId: employee.departmentId,
    };
    createEmployee.mockResolvedValue(employee);

    await expect(service.createEmployee(input)).resolves.toEqual(employee);
    expect(createEmployee).toHaveBeenCalledWith(input);
  });

  it('reads employees from the database', async () => {
    const employees = [{ id: '550e8400-e29b-41d4-a716-446655440000' }];
    getEmployees.mockResolvedValue(employees);

    await expect(service.getAllEmployees()).resolves.toEqual(employees);
    expect(getEmployees).toHaveBeenCalledTimes(1);
  });

  it('looks up an employee by its UUID', async () => {
    const id = '550e8400-e29b-41d4-a716-446655440000';
    const employee = { id };
    getEmployee.mockResolvedValue(employee);

    await expect(service.getEmployeeById(id)).resolves.toEqual(employee);
    expect(getEmployee).toHaveBeenCalledWith({ id });
  });
});
