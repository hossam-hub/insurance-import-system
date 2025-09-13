import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Upload, File, CheckCircle, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FileUploadZoneProps {
  onFileSelect: (file: File) => void;
  isProcessing?: boolean;
  className?: string;
}

export default function FileUploadZone({ onFileSelect, isProcessing = false, className }: FileUploadZoneProps) {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [dragActive, setDragActive] = useState(false);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (file) {
      setUploadedFile(file);
      onFileSelect(file);
      console.log('File selected:', file.name);
    }
    setDragActive(false);
  }, [onFileSelect]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
      'application/vnd.ms-excel': ['.xls']
    },
    multiple: false,
    onDragEnter: () => setDragActive(true),
    onDragLeave: () => setDragActive(false)
  });

  const handleRemoveFile = () => {
    setUploadedFile(null);
    console.log('File removed');
  };

  return (
    <Card 
      className={cn(
        "border-2 border-dashed transition-all duration-200 hover-elevate",
        isDragActive || dragActive ? "border-primary bg-primary/5" : "border-muted-foreground/25",
        isProcessing && "opacity-50 pointer-events-none",
        className
      )}
    >
      <CardContent className="p-8">
        {uploadedFile ? (
          <div className="text-center space-y-4" data-testid="file-uploaded">
            <div className="flex justify-center">
              <CheckCircle className="h-12 w-12 text-green-500" />
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-semibold">تم تحميل الملف بنجاح</h3>
              <div className="flex items-center justify-center gap-2 text-muted-foreground">
                <File className="h-4 w-4" />
                <span className="text-sm">{uploadedFile.name}</span>
              </div>
              <p className="text-sm text-muted-foreground">
                الحجم: {(uploadedFile.size / 1024).toFixed(1)} كيلوبايت
              </p>
            </div>
            <Button 
              variant="outline" 
              onClick={handleRemoveFile}
              data-testid="button-remove-file"
              className="hover-elevate"
            >
              إزالة الملف
            </Button>
          </div>
        ) : (
          <div {...getRootProps()} className="cursor-pointer text-center space-y-4">
            <input {...getInputProps()} data-testid="input-file" />
            <div className="flex justify-center">
              <div className={cn(
                "p-4 rounded-full transition-colors",
                isDragActive || dragActive ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
              )}>
                <Upload className="h-8 w-8" />
              </div>
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-semibold">
                {isDragActive || dragActive ? "إفلات الملف هنا" : "تحميل ملف Excel"}
              </h3>
              <p className="text-sm text-muted-foreground">
                اسحب وأفلت ملف Excel هنا أو انقر للتصفح
              </p>
              <p className="text-xs text-muted-foreground">
                يدعم ملفات .xlsx و .xls فقط
              </p>
            </div>
            {!isDragActive && !dragActive && (
              <Button data-testid="button-upload" className="hover-elevate">
                اختيار ملف
              </Button>
            )}
          </div>
        )}
        {isProcessing && (
          <div className="mt-4 flex items-center justify-center gap-2 text-primary">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary"></div>
            <span className="text-sm">جاري المعالجة...</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}