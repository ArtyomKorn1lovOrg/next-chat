'use client';

import { useMemo } from 'react';
import { IconButton, InputBase, SvgIcon } from '@mui/material';
import { useChatStore, type ChatStore } from '@app/chat/entities';

const MessageForm = () => {
  const inputText = useChatStore<string>((store: ChatStore) => store.messageFormData.text);
  const isHandle = useChatStore<boolean>((store: ChatStore) => !!store.messageFormData.id);
  const editText = useChatStore<(text: string) => void>((store: ChatStore) => store.textMessage);
  const addMessage = useChatStore<() => Promise<void>>((store: ChatStore) => store.addMessage);
  const updateMessage = useChatStore<() => Promise<void>>((store: ChatStore) => store.updateMessage);

  const disabled = useMemo<boolean>(() => inputText.length <= 0, [inputText]);

  const sendMessage = async (): Promise<void> => {
    if (isHandle) {
      await updateMessage();
      return;
    }
    await addMessage();
  };

  const changeText = (value: string): void => {
    editText(value);
  };

  return (
    <div className="b-chat-composer">
      <div className="b-chat-composer__field">
        <InputBase
          className="b-input"
          placeholder="Написать сообщение…"
          multiline
          maxRows={4}
          slotProps={{ input: { className: 'b-input__control' } }}
          value={inputText}
          onChange={(event) => changeText(event.target.value)}
        />
      </div>
      <IconButton
        className="b-btn"
        type="button"
        onClick={sendMessage}
        disabled={disabled}
      >
        <SvgIcon
          className="b-btn__icon"
          aria-hidden="true"
        >
          <path d="M2.1 3.1a.8.8 0 0 1 .9-.1l18 8.2a.9.9 0 0 1 0 1.6L3 21a.8.8 0 0 1-1.1-.9L3.5 14 13 12 3.5 10 1.9 4a.8.8 0 0 1 .2-.9Z" />
        </SvgIcon>
      </IconButton>
    </div>
  );
};

export default MessageForm;
