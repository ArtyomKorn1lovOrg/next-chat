import type { ServiceIdentifier } from 'inversify';
import type { UserRepositoryInterface } from '@app/user/entities/user/interfaces';

const UserRepositoryServiceId: ServiceIdentifier<UserRepositoryInterface> = Symbol.for('UserRepositoryServiceId');

export default UserRepositoryServiceId;
