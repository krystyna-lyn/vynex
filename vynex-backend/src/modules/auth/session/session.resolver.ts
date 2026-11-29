import { Context, Mutation, Resolver } from '@nestjs/graphql';
import { SessionService } from './session.service.js';
import { UserModel } from '../account/models/user.model.js';

@Resolver('Session')
export class SessionResolver {
  constructor(private readonly sessionService: SessionService) { }

  @Mutation(() => UserModel, { name: 'login' })
  public async login(@Context() { }) {
  }
}