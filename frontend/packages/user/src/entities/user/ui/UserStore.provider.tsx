'use client';

import { createContext, useState, type ReactNode, useContext } from 'react';
import { useStore } from 'zustand';
import { createUserStore, type UserStore } from '@app/user/entities/user/store';

type UserStoreApi = ReturnType<typeof createUserStore>;

const UserStoreContext = createContext<UserStoreApi | null>(null);

type UserStoreProviderProps = {
  children: ReactNode;
};

export const UserStoreProvider = ({ children }: UserStoreProviderProps) => {
  const [store] = useState(() => createUserStore());

  return <UserStoreContext.Provider value={store}>{children}</UserStoreContext.Provider>;
};

export const useUserStore = <T,>(selector: (store: UserStore) => T): T => {
  const store = useContext(UserStoreContext);
  if (!store) {
    throw new Error('useUserStore не может использоваться без UserStoreContext');
  }
  return useStore(store, selector);
};
