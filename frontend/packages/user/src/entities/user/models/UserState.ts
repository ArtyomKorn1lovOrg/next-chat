import type User from '@app/user/entities/user/models/User';

interface UserState {
  isAuthorize: boolean;
  loading: boolean;
  user?: User | null;
}

export default UserState;
