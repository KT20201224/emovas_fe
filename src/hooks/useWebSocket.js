import { useEffect, useRef, useCallback } from 'react';

const WS_URL = 'ws://localhost:8000/ws';

export default function useWebSocket(onMessage) {
  const wsRef = useRef(null);
  const reconnectTimeoutRef = useRef(null);
  
  const connect = useCallback(() => {
    try {
      const ws = new WebSocket(WS_URL);
      
      ws.onopen = () => {
        console.log('WebSocket 연결됨');
      };
      
      ws.onmessage = (event) => {
        try {
          const message = JSON.parse(event.data);
          onMessage(message);
        } catch (err) {
          console.error('메시지 파싱 실패:', err);
        }
      };
      
      ws.onclose = () => {
        console.log('WebSocket 연결 끊김, 재연결 시도...');
        // 3초 후 재연결
        reconnectTimeoutRef.current = setTimeout(connect, 3000);
      };
      
      ws.onerror = (error) => {
        console.error('WebSocket 에러:', error);
      };
      
      wsRef.current = ws;
    } catch (err) {
      console.error('WebSocket 연결 실패:', err);
      reconnectTimeoutRef.current = setTimeout(connect, 3000);
    }
  }, [onMessage]);
  
  useEffect(() => {
    connect();
    
    return () => {
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
      }
      if (wsRef.current) {
        wsRef.current.close();
      }
    };
  }, [connect]);
  
  return wsRef;
}
