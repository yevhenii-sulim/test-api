import { IsArray, IsNumber, IsString } from 'class-validator';

export class CreateUserDto {
  @IsString()
  name!: string;
  @IsString()
  phone!: string;
  @IsArray()
  address!: string[];
}
