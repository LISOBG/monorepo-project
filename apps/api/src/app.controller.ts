import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { UserDto, UserRole } from '@my/shared-types';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}
  
  @Get('user')
  getUser() : UserDto & {role: UserRole} {
    return {
      id: 1,
      name: 'test2',
      email: 'test@example.com',
      role: UserRole.User,
    }
  }

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
}
