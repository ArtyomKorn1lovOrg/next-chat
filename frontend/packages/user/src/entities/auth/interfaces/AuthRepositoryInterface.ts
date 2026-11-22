import type { CommonResponse } from '@app/shared';
import type { AuthData } from '@app/user/entities/auth/models';

interface AuthRepositoryInterface {
  login(authData: AuthData): Promise<CommonResponse>;
}

export default AuthRepositoryInterface;
