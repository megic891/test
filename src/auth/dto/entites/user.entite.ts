import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { Field, ObjectType, ID } from '@nestjs/graphql';

@Schema({ timestamps: true })
@ObjectType()
export class User extends Document {
   @Field(() => ID)
  declare_id: string;

  @Prop({ required: true, unique: true })
  @Field()
  email: string;

  @Prop({ required: true })
  password: string;

  @Prop()
  @Field({ nullable: true })
  verificationCode?: string;

  @Prop({ default: false })
  @Field()
  isVerified: boolean;
}

export const UserSchema = SchemaFactory.createForClass(User);