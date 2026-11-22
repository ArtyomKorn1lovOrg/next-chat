import { DependencyContainer } from '@app/shared';
import { AuthRepositoryServiceId, AuthRepository, UserRepositoryServiceId, UserRepository } from '@app/user/entities';

DependencyContainer.bind(AuthRepositoryServiceId).to(AuthRepository);
DependencyContainer.bind(UserRepositoryServiceId).to(UserRepository);
