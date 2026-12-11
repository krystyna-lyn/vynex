import { Args, Context, Mutation, Resolver } from '@nestjs/graphql';
import { SessionService } from './session.service.js';
import { UserModel } from '../account/models/user.model.js';
import type { GqlContext } from '../../../shared/types/gql-context.types.js';
import { LoginInput } from './inputs/login.input.js';

@Resolver('Session')
export class SessionResolver {
  public constructor(private readonly sessionService: SessionService) { }

  @Mutation(() => UserModel, { name: 'login' })
  public async login(
    @Context() { req }: GqlContext & { req: Parameters<SessionService['login']>[0] },
    @Args('data') input: LoginInput
  ) {
    return this.sessionService.login(req, input)
  }

  @Mutation(() => Boolean, { name: 'logout' })
  public async logout(
    @Context() { req }: GqlContext & { req: Parameters<SessionService['logout']>[0] },

  ) {
    return this.sessionService.logout(req)
  }
}