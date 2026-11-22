import type { ServiceIdentifier } from 'inversify';
import type { AuthRepositoryInterface } from '@app/user/entities/auth/interfaces';

const AuthRepositoryServiceId: ServiceIdentifier<AuthRepositoryInterface> = Symbol.for('AuthRepositoryServiceId');

export default AuthRepositoryServiceId;
