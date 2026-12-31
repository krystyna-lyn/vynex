import { Args, Context, Mutation, Resolver } from '@nestjs/graphql';
import { SessionService } from './session.service.js';
import { UserModel } from '../account/models/user.model.js';
import type { GqlContext } from '../../../shared/types/gql-context.types.js';
import { LoginInput } from './inputs/login.input.js';
import { UserAgent } from '../../../shared/decorators/user-agent.decorator.js';

@Resolver('Session')
export class SessionResolver {
  public constructor(private readonly sessionService: SessionService) { }

  @Mutation(() => UserModel, { name: 'loginUser' })

  public async login(
    @Context() { req }: GqlContext & { req: Parameters<SessionService['login']>[0] },
    @Args('data') input: LoginInput,
    @UserAgent() userAgent: string

  ) {
    return this.sessionService.login(req, input, userAgent)
  }

  @Mutation(() => Boolean, { name: 'logoutUser' })
  public async logout(
    @Context() { req }: GqlContext & { req: Parameters<SessionService['logout']>[0] },

  ) {
    return this.sessionService.logout(req)
  }
}