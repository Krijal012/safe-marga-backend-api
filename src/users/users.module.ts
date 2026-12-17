import { Module } from '@nestjs/common';
import { UsersService } from './users.service.js';
import { UsersController } from './users.controller.js';
import { MatchPassword } from './validators/match-password.validator.js';

@Module({
  controllers: [UsersController],
  providers: [UsersService, MatchPassword],
})
export class UsersModule {}
