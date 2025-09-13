import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Database, FileSpreadsheet, TableProperties, Home } from 'lucide-react';
import { Link, useLocation } from 'wouter';
import ThemeToggle from './ThemeToggle';

interface HeaderProps {
  isConnected: boolean;
  className?: string;
}

export default function Header({ isConnected, className }: HeaderProps) {
  const [location] = useLocation();

  return (
    <Card className={className}>
      <CardContent className="py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <FileSpreadsheet className="h-6 w-6 text-primary" />
              <div>
                <h1 className="text-xl font-bold" data-testid="text-app-title">
                  استيراد بيانات Oracle
                </h1>
                <p className="text-sm text-muted-foreground">
                  تطبيق إدراج ملفات Excel في قاعدة البيانات
                </p>
              </div>
            </div>
            
            <nav className="flex items-center gap-2">
              <Link href="/">
                <Button 
                  variant={location === '/' ? 'default' : 'ghost'}
                  size="sm"
                  className="flex items-center gap-2"
                  data-testid="link-home"
                >
                  <Home className="h-4 w-4" />
                  الرئيسية
                </Button>
              </Link>
              
              <Link href="/records">
                <Button 
                  variant={location === '/records' ? 'default' : 'ghost'}
                  size="sm"
                  className="flex items-center gap-2"
                  data-testid="link-records"
                >
                  <TableProperties className="h-4 w-4" />
                  السجلات المستوردة
                </Button>
              </Link>
            </nav>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Database className="h-4 w-4 text-muted-foreground" />
              <Badge 
                variant={isConnected ? "default" : "outline"}
                className={isConnected ? "bg-green-100 text-green-800" : ""}
                data-testid="status-connection"
              >
                {isConnected ? "متصل" : "غير متصل"}
              </Badge>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}