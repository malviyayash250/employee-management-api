import { defineContract, now, postgres18, postgresDriver } from '@prisma/orm-postgres/contract-builder';

export const contract = defineContract({ requiredCapabilities: [...postgres18, ...postgresDriver] }, ({ field, model, rel, gen, type }) => {
  

  const Department = model('Department', {
    fields: {
      id: field.column(type.sql.Char(36)).id().onCreate(gen.uuid()),
      name: field.column(type.String()).unique(),
      createdAt: field.column(type.DateTime()).default(now()).onCreate(gen.now()),
      updatedAt: field.column(type.temporal.UpdatedAt()),
    },
  });

  const Employee = model('Employee', {
    fields: {
      id: field.column(type.sql.Char(36)).id().onCreate(gen.uuid()),
      firstName: field.column(type.String()),
      lastName: field.column(type.String()),
      email: field.column(type.String()).unique(),
      salary: field.column(type.Float()),
      departmentId: field.column(type.sql.Char(36)).optional(),
      createdAt: field.column(type.DateTime()).default(now()).onCreate(gen.now()),
      updatedAt: field.column(type.temporal.UpdatedAt()),
    },
  });

  const Post = model('Post', {
    fields: {
      authorId: field.column(type.Uuid()),
      content: field.column(type.String()).optional(),
      createdAt: field.column(type.DateTime()).default(now()).onCreate(gen.now()),
      id: field.column(type.Uuid()).id().onCreate(gen.uuid()),
      title: field.column(type.String()),
      updatedAt: field.column(type.temporal.UpdatedAt()),
    },
  });

  const User = model('User', {
    fields: {
      createdAt: field.column(type.DateTime()).default(now()).onCreate(gen.now()),
      email: field.column(type.String()).unique(),
      id: field.column(type.Uuid()).id().onCreate(gen.uuid()),
      name: field.column(type.String()).optional(),
      updatedAt: field.column(type.temporal.UpdatedAt()),
      username: field.column(type.String()).optional(),
    },
  });

  return {
    models: {
      Department: Department.relations({
        employees: rel.hasMany(Employee, { by: 'departmentId' }),
      }),

      Employee: Employee.relations({
        department: rel.belongsTo(Department, {
          from: 'departmentId',
          to: 'id',
        }).sql({
          fk: { name: 'employee_departmentId_fkey' },
        }),
      }),
      Post: Post.relations({
        author: rel.belongsTo(User, {
          from: 'authorId',
          to: 'id',
        }),
      }),
      User: User.relations({
        posts: rel.hasMany(Post, { by: 'authorId' }),
      }),
    },
  };
});
