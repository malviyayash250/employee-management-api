export interface PaginationOptions {
  page: number;
  limit: number;
  sortBy?: EmployeeSortField;
  sortOrder?: SortOrder;
}

export type EmployeeSortField = 'id' | 'name' | 'email';

export type SortOrder = 'asc' | 'desc';