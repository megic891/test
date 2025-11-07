import { Resolver, Mutation, Args, Query } from '@nestjs/graphql';
import { AuthService } from './auht.service';
import { RegisterInput } from './dto/register.input';
import { LoginInput } from './dto/login.input';
import { VerifyCodeInput } from './dto/verify-code.input';
import { ForgotPasswordInput } from './dto/forgot-password.input';

@Resolver()
export class AuthResolver {
  constructor(private readonly authService: AuthService) { }

  @Mutation(() => String)
  login(@Args('input') input: LoginInput) {
    return this.authService.login(input);
  }

  @Mutation(() => String)
  verifyCode(@Args('input') input: VerifyCodeInput) {
    return this.authService.verifyCode(input);
  }

  @Mutation(() => String)
  forgotPassword(@Args('input') input: ForgotPasswordInput) {
    return this.authService.forgotPassword(input);
  }

  @Query(() => String)
  sayHello(): string {
    return 'GraphQL Auth API ishga tushdi ';
  }


  @Mutation(() => String)
  register(
    @Args('email') email: string,
    @Args('password') password: string,
    @Args('name') name: string,
  ): string {

    return `User ${email} registered`;
  }
}