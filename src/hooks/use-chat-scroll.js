import { useRef, useCallback } from 'react';

export function useChatScroll() {
  const messagesEndRef = useRef(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return { messagesEndRef, scrollToBottom };
}
