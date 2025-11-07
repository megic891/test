import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthService } from './auht.service';
import { AuthResolver } from './auht.resolver';
import { User, UserSchema } from './dto/entites/user.entite';

@Module({
  imports: [MongooseModule.forFeature([{ name: User.name, schema: UserSchema }])],
  providers: [AuthService, AuthResolver],
})
export class AuthModule {}