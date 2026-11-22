import type { SimpleObject } from '@app/shared';
import type { AuthData } from '@app/user/entities/auth/models';

export const create = (rawObject: AuthData | SimpleObject): AuthData => {
  return {
    email: rawObject.email,
    password: rawObject.password,
  };
};

export const createInitial = (): AuthData => {
  return {
    email: '',
    password: '',
  }
}
