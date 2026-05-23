export type ApiResponse<T> =
  | { success: true; data: T }
  | { success: false; error: string; code?: string };

export type UserProfile = {
  id: string;
  name: string;
  email: string;
  image: string | null;
};

export type PaginatedResponse<T> = {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
};
