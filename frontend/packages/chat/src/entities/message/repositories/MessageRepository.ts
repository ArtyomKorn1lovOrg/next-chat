import { injectable, inject } from 'inversify';
import { RestApiClientServiceId } from '@app/shared';
import type { ApiClientInterface, CommonResponse } from '@app/shared';
import type { MessageRepositoryInterface } from '@app/chat/entities/message/interfaces';
import type { MessagesResponse, FindMessagePayload, MessageCreate, MessageUpdate } from '@app/chat/entities/message/models';

@injectable()
export default class MessageRepository implements MessageRepositoryInterface {
  public constructor(
    @inject(RestApiClientServiceId)
    private apiClient: ApiClientInterface,
  ) {}

  public async find(payload: FindMessagePayload): Promise<MessagesResponse> {
    const response = await this.apiClient.post<FindMessagePayload, MessagesResponse>('api/v1/chat/messages/search', {
      data: payload,
    });
    return response as MessagesResponse;
  }

  public async create(createdMessage: MessageCreate): Promise<CommonResponse> {
    const response = await this.apiClient.post<MessageCreate, CommonResponse>('api/v1/chat/messages/create', {
      data: createdMessage,
    });
    return response as CommonResponse;
  }

  public async update(updatedMessage: MessageUpdate): Promise<CommonResponse> {
    const response = await this.apiClient.put<MessageCreate, CommonResponse>('api/v1/chat/messages/update', {
      data: updatedMessage,
    });
    return response as CommonResponse;
  }

  public async delete(id: number): Promise<CommonResponse> {
    const response = await this.apiClient.delete<void, CommonResponse>(`api/v1/chat/messages/${id}/delete`);
    return response as CommonResponse;
  }
}
