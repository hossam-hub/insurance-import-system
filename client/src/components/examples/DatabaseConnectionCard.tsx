import { useState } from 'react';
import DatabaseConnectionCard from '../DatabaseConnectionCard';

export default function DatabaseConnectionCardExample() {
  const [isConnected, setIsConnected] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState<'connected' | 'disconnected' | 'connecting' | 'error'>('disconnected');

  const handleConnect = (settings: any) => {
    setConnectionStatus('connecting');
    // Simulate connection process
    setTimeout(() => {
      setConnectionStatus('connected');
      setIsConnected(true);
      console.log('Connected successfully');
    }, 2000);
  };

  const handleDisconnect = () => {
    setConnectionStatus('disconnected');
    setIsConnected(false);
    console.log('Disconnected');
  };

  return (
    <div className="max-w-md mx-auto">
      <DatabaseConnectionCard
        isConnected={isConnected}
        connectionStatus={connectionStatus}
        onConnect={handleConnect}
        onDisconnect={handleDisconnect}
      />
    </div>
  );
}