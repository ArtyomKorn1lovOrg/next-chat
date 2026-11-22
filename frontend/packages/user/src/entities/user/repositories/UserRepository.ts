import { injectable, inject } from 'inversify';
import { RestApiClientServiceId } from '@app/shared';
import type { ApiClientInterface, CommonResponse } from '@app/shared';
import type { User } from '@app/user/entities/user/models';
import type { UserRepositoryInterface } from '@app/user/entities/user/interfaces';
import { UserMapper } from '@app/user/entities/user/mappers';

@injectable()
export default class UserRepository implements UserRepositoryInterface {
  public constructor(
    @inject(RestApiClientServiceId)
    private apiClient: ApiClientInterface,
  ) {}

  public async getUser(): Promise<User> {
    const response = await this.apiClient.get<void, User>('api/v1/user');
    return UserMapper.fromJsonToObject(response);
  }
}
