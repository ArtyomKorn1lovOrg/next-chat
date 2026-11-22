import { User, type UserState } from '@app/user/entities/user/models';

export const create = (rawObject: User): User => {
  return new User(rawObject.id, rawObject.connectionInfo, rawObject.personal, rawObject.picture);
};

export const createInitialState = (): UserState => {
  return { isAuthorize: false, loading: false, user: null };
};
