import { Module } from '@nestjs/common';
import { CityModule } from '~/city/city.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [CityModule, AuthModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
