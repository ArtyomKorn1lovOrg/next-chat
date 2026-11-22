import { injectable, inject } from 'inversify';
import { RestApiClientServiceId } from '@app/shared';
import type { ApiClientInterface, CommonResponse } from '@app/shared';
import type { AuthRepositoryInterface } from '@app/user/entities/auth/interfaces';
import type { AuthData } from '@app/user/entities/auth/models';

@injectable()
export default class AuthRepository implements AuthRepositoryInterface {
  public constructor(
    @inject(RestApiClientServiceId)
    private apiClient: ApiClientInterface,
  ) {}

  public async login(authData: AuthData): Promise<CommonResponse> {
    const response = await this.apiClient.post<AuthData, CommonResponse>('api/v1/user/login', {
      data: authData,
    });
    return response as CommonResponse;
  }
}
