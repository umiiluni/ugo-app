import { useEffect } from 'react';
import socket from '../services/socket';

const useSocket = (userId, onEvent) => {
  useEffect(() => {
    if (!userId) return;

    socket.connect();
    socket.emit('join', userId);

    // Escuchar eventos comunes
    socket.on('newOrder', (data) => onEvent('newOrder', data));
    socket.on('locationChanged', (data) => onEvent('locationChanged', data));
    socket.on('statusUpdate', (data) => onEvent('statusUpdate', data));

    return () => {
      socket.off('newOrder');
      socket.off('locationChanged');
      socket.off('statusUpdate');
      socket.disconnect();
    };
  }, [userId, onEvent]);

  return socket;
};

export default useSocket;
