import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Database, Wifi, WifiOff, Settings, Eye, EyeOff } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ConnectionSettings {
  host: string;
  port: string;
  database: string;
  username: string;
  password: string;
}

interface DatabaseConnectionCardProps {
  isConnected: boolean;
  connectionStatus: 'connected' | 'disconnected' | 'connecting' | 'error';
  onConnect: (settings: ConnectionSettings) => void;
  onDisconnect: () => void;
  className?: string;
}

export default function DatabaseConnectionCard({
  isConnected,
  connectionStatus,
  onConnect,
  onDisconnect,
  className
}: DatabaseConnectionCardProps) {
  const [showSettings, setShowSettings] = useState(!isConnected);
  const [showPassword, setShowPassword] = useState(false);
  const [settings, setSettings] = useState<ConnectionSettings>({
    host: '10.11.0.4',
    port: '1521',
    database: 'SBAAR',
    username: '',
    password: ''
  });

  const handleConnect = () => {
    console.log('Connecting to database with settings:', { ...settings, password: '***' });
    onConnect(settings);
  };

  const handleDisconnect = () => {
    console.log('Disconnecting from database');
    onDisconnect();
  };

  const toggleSettings = () => {
    setShowSettings(!showSettings);
    console.log('Settings toggled:', !showSettings);
  };

  const getStatusBadge = () => {
    switch (connectionStatus) {
      case 'connected':
        return (
          <Badge variant="default" className="bg-green-100 text-green-800" data-testid="status-connected">
            <Wifi className="h-3 w-3 ml-1" />
            متصل
          </Badge>
        );
      case 'connecting':
        return (
          <Badge variant="secondary" className="bg-blue-100 text-blue-800" data-testid="status-connecting">
            <div className="animate-spin rounded-full h-3 w-3 border-b border-blue-600 ml-1"></div>
            جاري الاتصال
          </Badge>
        );
      case 'error':
        return (
          <Badge variant="destructive" data-testid="status-error">
            <WifiOff className="h-3 w-3 ml-1" />
            خطأ في الاتصال
          </Badge>
        );
      default:
        return (
          <Badge variant="outline" data-testid="status-disconnected">
            <WifiOff className="h-3 w-3 ml-1" />
            غير متصل
          </Badge>
        );
    }
  };

  return (
    <Card className={cn("border-2", isConnected && "border-green-200", className)}>
      <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0 pb-4">
        <div className="flex items-center gap-2">
          <Database className="h-5 w-5 text-primary" />
          <CardTitle>قاعدة بيانات Oracle</CardTitle>
        </div>
        <div className="flex items-center gap-2">
          {getStatusBadge()}
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleSettings}
            data-testid="button-toggle-settings"
            className="hover-elevate"
          >
            <Settings className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {isConnected && !showSettings && (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">العنوان:</span>
                <p className="font-medium" data-testid="text-host">{settings.host}:{settings.port}</p>
              </div>
              <div>
                <span className="text-muted-foreground">قاعدة البيانات:</span>
                <p className="font-medium" data-testid="text-database">{settings.database}</p>
              </div>
            </div>
            <Button
              variant="destructive"
              onClick={handleDisconnect}
              disabled={connectionStatus === 'connecting'}
              data-testid="button-disconnect"
              className="w-full hover-elevate"
            >
              قطع الاتصال
            </Button>
          </div>
        )}

        {showSettings && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="host">عنوان الخادم</Label>
                <Input
                  id="host"
                  value={settings.host}
                  onChange={(e) => setSettings({ ...settings, host: e.target.value })}
                  placeholder="10.11.0.4"
                  data-testid="input-host"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="port">المنفذ</Label>
                <Input
                  id="port"
                  value={settings.port}
                  onChange={(e) => setSettings({ ...settings, port: e.target.value })}
                  placeholder="1521"
                  data-testid="input-port"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="database">اسم قاعدة البيانات</Label>
              <Input
                id="database"
                value={settings.database}
                onChange={(e) => setSettings({ ...settings, database: e.target.value })}
                placeholder="SBAAR"
                data-testid="input-database"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="username">اسم المستخدم</Label>
              <Input
                id="username"
                value={settings.username}
                onChange={(e) => setSettings({ ...settings, username: e.target.value })}
                placeholder="اسم المستخدم"
                data-testid="input-username"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="password">كلمة المرور</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={settings.password}
                  onChange={(e) => setSettings({ ...settings, password: e.target.value })}
                  placeholder="كلمة المرور"
                  data-testid="input-password"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute left-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                  onClick={() => setShowPassword(!showPassword)}
                  data-testid="button-toggle-password"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </div>
            
            <div className="flex gap-2">
              <Button
                onClick={handleConnect}
                disabled={connectionStatus === 'connecting' || !settings.username || !settings.password}
                className="flex-1 hover-elevate"
                data-testid="button-connect"
              >
                {connectionStatus === 'connecting' ? 'جاري الاتصال...' : 'اتصال'}
              </Button>
              {isConnected && (
                <Button
                  variant="outline"
                  onClick={toggleSettings}
                  data-testid="button-cancel-settings"
                  className="hover-elevate"
                >
                  إلغاء
                </Button>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}