import { DynamicModule, Module } from '@nestjs/common';
import { TypeOrmDatabaseModule } from './typeorm/typeorm-database.module';

@Module({})
export class DatabaseModule {
  static forRoot(opts?: { migrations?: string[] }): DynamicModule {
    const { migrations } = opts || {};
    return {
      module: DatabaseModule,
      imports: [
        TypeOrmDatabaseModule.forRoot({
          migrations,
          entities: [],
        }),
      ],
      providers: [],
      exports: [],
    };
  }
}
