import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { join } from 'path';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    // 🔹 MongoDB ulanishi
    MongooseModule.forRoot('mongodb://localhost:27017/auth_db'),

    // 🔹 GraphQL sozlamalari
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,                // bu qator endi majburiy
      autoSchemaFile: join(process.cwd(), 'src/schema.gql'), // schema faylini avtomatik yaratadi
      playground: true,                    // GraphQL Playground yoqilgan
      sortSchema: true,                    // schema ni tartiblash (ixtiyoriy)
    }),

    // 🔹 Auth modulini ulash
    AuthModule,
  ],
})
export class AppModule {}