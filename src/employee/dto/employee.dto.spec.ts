import { validate } from 'class-validator';
import { CreateEmployeeDto } from './employee.dto';

describe('CreateEmployeeDto', () => {
  it('allows departmentId to be omitted', async () => {
    const dto = Object.assign(new CreateEmployeeDto(), {
      firstName: 'Yash',
      lastName: 'Malviya',
      email: 'yash@gmail.com',
      salary: 5,
    });

    const errors = await validate(dto);

    expect(errors).toHaveLength(0);
  });
});
