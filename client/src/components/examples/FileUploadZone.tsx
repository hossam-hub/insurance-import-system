import FileUploadZone from '../FileUploadZone';

export default function FileUploadZoneExample() {
  const handleFileSelect = (file: File) => {
    console.log('Selected file:', file.name);
  };

  return (
    <div className="max-w-md mx-auto">
      <FileUploadZone onFileSelect={handleFileSelect} />
    </div>
  );
}