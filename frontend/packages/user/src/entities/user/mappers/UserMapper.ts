import { ResponseException } from '@app/shared';
import type { User } from '@app/user/entities/user/models';
import { UserFactory } from '@app/user/entities/user/factories';

export const fromJsonToObject = (json: User | null | undefined): User => {
  if (!json) {
    throw new ResponseException({
      message: 'Произошла ошибка получения пользователя, повторите позже',
      status: 500,
    });
  }
  return UserFactory.create(json);
};
