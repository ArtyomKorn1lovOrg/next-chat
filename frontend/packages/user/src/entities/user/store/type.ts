import type { UserState } from '@app/user/entities/user/models';
import type { UserStoreActions } from '@app/user/entities/user/interfaces';

type UserStore = UserStoreActions & UserState;

export default UserStore;
