import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { AccountService } from './account.service.js';
import { Authorization } from '../../../shared/decorators/auth.decorator.js';
import { UserModel } from './models/user.model.js';
import { CreateUserInput } from './input/create.user.input.js';
import { Authorized } from '../../../shared/decorators/authorized.decorator.js';

@Resolver('Account')
export class AccountResolver {
  constructor(private readonly accountService: AccountService) { }

  @Authorization()
  @Query(() => UserModel, { name: 'findProfile' })
  public async me(@Authorized('id') id: string) {
    return this.accountService.me(id)
  }

  @Mutation(() => UserModel, { name: 'createUser' })

  public async create(@Args('data') input: CreateUserInput) {
    return this.accountService.create(input)
  }

}
