import type { User } from '@app/user/entities/user/models';

interface UserRepositoryInterface {
  getUser(): Promise<User>;
}

export default UserRepositoryInterface;
