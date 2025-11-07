import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as bcrypt from 'bcrypt';
import * as jwt from 'jsonwebtoken';
import { User } from './dto/entites/user.entite';
import { RegisterInput } from './dto/register.input';
import { LoginInput } from './dto/login.input';
import { VerifyCodeInput } from './dto/verify-code.input';
import { ForgotPasswordInput } from './dto/forgot-password.input';
import { sendEmail } from '../common/utils/send-email';
import { jwtConstants } from '../common/constants/jwt.constants';

@Injectable()
export class AuthService {
  constructor(@InjectModel(User.name) private userModel: Model<User>) {}

  async register(input: RegisterInput): Promise<string> {
    const { email, password } = input;
    const existing = await this.userModel.findOne({ email });
    if (existing) throw new UnauthorizedException('User already exists');

    const hashed = await bcrypt.hash(password, 10);
    const verificationCode = Math.floor(100000 + Math.random() * 900000).toString();

    const user = new this.userModel({ email, password: hashed, verificationCode });
    await user.save();

    await sendEmail(email, 'Verify your account', `Your code is: ${verificationCode}`);

    return 'Verification code sent to email';
  }

  async login(input: LoginInput): Promise<string> {
    const { email, password } = input;
    const user = await this.userModel.findOne({ email });
    if (!user) throw new UnauthorizedException('User not found');

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) throw new UnauthorizedException('Invalid credentials');

    const token = jwt.sign({ id: user._id }, jwtConstants.secret, { expiresIn: '7d' });
    return token;
  }

  async verifyCode(input: VerifyCodeInput): Promise<string> {
    const { email, code } = input;
    const user = await this.userModel.findOne({ email });
    if (!user) throw new UnauthorizedException('User not found');

    if (user.verificationCode !== code) throw new UnauthorizedException('Invalid code');

    user.isVerified = true;
    (user as any).verificationCode = null;
    await user.save();

    return 'Email verified successfully';
  }

  async forgotPassword(input: ForgotPasswordInput): Promise<string> {
    const { email } = input;
    const user = await this.userModel.findOne({ email });
    if (!user) throw new UnauthorizedException('User not found');

    const code = Math.floor(100000 + Math.random() * 900000).toString();
    user.verificationCode = code;
    await user.save();

    await sendEmail(email, 'Reset Password Code', `Your reset code is: ${code}`);

    return 'Reset code sent to your email';
  }
}