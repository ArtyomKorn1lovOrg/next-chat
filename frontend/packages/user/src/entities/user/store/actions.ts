import type { StoreApi } from 'zustand';
import { DependencyContainer, PaginationFactory, type ResponseException, type CommonResponse } from '@app/shared';
import type { User } from '@app/user/entities/user/models';
import { UserRepositoryServiceId } from '@app/user/entities/user/service-ids';
import type { UserRepositoryInterface, UserStoreActions } from '@app/user/entities/user/interfaces';
import type UserStore from '@app/user/entities/user/store/type';

const userRepository: UserRepositoryInterface = DependencyContainer.get(UserRepositoryServiceId);

type SetState = StoreApi<UserStore>['setState'];
type GetState = StoreApi<UserStore>['getState'];

const createActions = (set: SetState, _: GetState): UserStoreActions => ({
  async get(this: UserStore): Promise<void> {
    try {
      if (!this.isAuthorize) {
        return;
      }
      set((_) => ({
        loading: true,
      }));
      const user: User = await userRepository.getUser();
      set((_) => ({
        loading: false,
        user: user,
      }));
    } catch (_) {
      set((_) => ({
        loading: false,
      }));
    }
  },
});

export default createActions;
