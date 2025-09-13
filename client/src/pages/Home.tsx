import { useState } from 'react';
import Header from '@/components/Header';
import DatabaseConnectionCard from '@/components/DatabaseConnectionCard';
import ImportWizard from '@/components/ImportWizard';

export default function Home() {
  const [isConnected, setIsConnected] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState<'connected' | 'disconnected' | 'connecting' | 'error'>('disconnected');

  const handleConnect = (settings: any) => {
    setConnectionStatus('connecting');
    // Simulate connection process
    setTimeout(() => {
      setConnectionStatus('connected');
      setIsConnected(true);
      console.log('Connected to Oracle database');
    }, 2000);
  };

  const handleDisconnect = () => {
    setConnectionStatus('disconnected');
    setIsConnected(false);
    console.log('Disconnected from Oracle database');
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto p-6 space-y-6 max-w-6xl">
        <Header isConnected={isConnected} />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <DatabaseConnectionCard
              isConnected={isConnected}
              connectionStatus={connectionStatus}
              onConnect={handleConnect}
              onDisconnect={handleDisconnect}
            />
          </div>
          
          <div className="lg:col-span-2">
            <ImportWizard isConnected={isConnected} />
          </div>
        </div>
      </div>
    </div>
  );
}