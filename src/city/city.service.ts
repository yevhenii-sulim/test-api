import { Injectable } from '@nestjs/common';
import { CityList } from '~/city/dto/city.dto';
import { cities, cityList } from 'data';

@Injectable()
export class CityService {
  findAll(): string[] {
    return cityList;
  }

  findOne(city: string): CityList | undefined {
    return cities.find((item) => item.city === city);
  }
}
