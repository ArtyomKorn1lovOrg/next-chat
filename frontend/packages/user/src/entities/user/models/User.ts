import type { Picture } from '@app/shared';
import { Status } from '@app/user/entities/user/enums';
import type Personal from '@app/user/entities/user/models/Personal';
import type ConnectionInfo from '@app/user/entities/user/models/ConnectionInfo';

export default class User {
  public constructor(
    public id: number,
    public connectionInfo: ConnectionInfo,
    public personal: Personal,
    public picture?: Picture | null,
  ) {}

  public isOnline(): boolean {
    return this.connectionInfo.status === Status.online;
  }
}
