import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from './modules/shared/config/config.module';
import { DatabaseModule } from './modules/shared/database/database.module';

@Module({
  imports: [ConfigModule.forRoot(), DatabaseModule.forRoot()],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
