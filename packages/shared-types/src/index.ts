export interface UserDto {
  id: number;
  name: string;
  email: string;
}

export enum UserRole {
  Admin = 'admin',
  User = 'user',
}