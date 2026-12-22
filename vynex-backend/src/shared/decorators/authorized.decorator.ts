import { createParamDecorator, type ExecutionContext } from "@nestjs/common";
import { GqlExecutionContext } from "@nestjs/graphql";
import { User } from "../../generated/prisma/client.js";

export const Authorized = createParamDecorator(
    (data: keyof User, ctx: ExecutionContext) => {
        let user: User | undefined;

        if (ctx.getType() === 'http') {
            user = ctx.switchToHttp().getRequest().user;
        } else {
            const context = GqlExecutionContext.create(ctx);
            user = context.getContext().req.user;
        }
        Authorized()


        return user ? (data ? user[data] : user) : undefined;
    }
) 