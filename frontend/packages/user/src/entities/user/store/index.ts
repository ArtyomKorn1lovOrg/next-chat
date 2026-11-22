import { createStore } from 'zustand/vanilla';
import { UserFactory } from '@app/user/entities/user/factories';
import type UserStore from '@app/user/entities/user/store/type';
import createActions from '@app/user/entities/user/store/actions';

export const createUserStore = () =>
  createStore<UserStore>()((set, get) => ({
    ...UserFactory.createInitialState(),
    ...createActions(set, get),
  }));

export type { UserStore };
