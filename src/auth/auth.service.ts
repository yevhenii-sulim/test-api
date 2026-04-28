import { Injectable } from '@nestjs/common';
import { CreateUserDto } from '~/auth/dto/create-user.dto';

@Injectable()
export class AuthService {
  async createUser(data: CreateUserDto): Promise<CreateUserDto> {
    return data;
  }
}
