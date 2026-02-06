import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useUploadVisualInput } from '../../hooks/useQueries';
import { ExternalBlob } from '../../backend';
import { MAX_IMAGE_BYTES, formatFileSize } from '../../constants/uploads';
import { toast } from 'sonner';
import { Upload, Loader2 } from 'lucide-react';

export default function VisualInputUploader() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [notes, setNotes] = useState('');
  const [uploadProgress, setUploadProgress] = useState(0);
  const uploadMutation = useUploadVisualInput();

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > MAX_IMAGE_BYTES) {
      toast.error(`File size exceeds maximum of ${formatFileSize(MAX_IMAGE_BYTES)}`);
      return;
    }

    if (!file.type.startsWith('image/')) {
      toast.error('Please select an image file');
      return;
    }

    setSelectedFile(file);
    setUploadProgress(0);
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    try {
      const arrayBuffer = await selectedFile.arrayBuffer();
      const uint8Array = new Uint8Array(arrayBuffer);
      
      const blob = ExternalBlob.fromBytes(uint8Array).withUploadProgress((percentage) => {
        setUploadProgress(percentage);
      });

      await uploadMutation.mutateAsync({
        blob,
        name: selectedFile.name,
        contentType: selectedFile.type,
        size: BigInt(selectedFile.size),
        notes: notes.trim(),
      });

      toast.success('Image uploaded successfully!');
      setSelectedFile(null);
      setNotes('');
      setUploadProgress(0);
      
      // Reset file input
      const fileInput = document.getElementById('file-input') as HTMLInputElement;
      if (fileInput) fileInput.value = '';
    } catch (error: any) {
      if (error.message?.includes('Unauthorized')) {
        toast.error('Please sign in to upload images');
      } else {
        toast.error('Failed to upload image');
      }
      console.error(error);
    }
  };

  return (
    <Card className="shadow-soft">
      <CardHeader>
        <CardTitle className="fashion-subheading">Upload Visual Input</CardTitle>
        <CardDescription>
          Add images of your wardrobe or style inspiration
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="file-input">Select Image</Label>
          <Input
            id="file-input"
            type="file"
            accept="image/*"
            onChange={handleFileSelect}
            disabled={uploadMutation.isPending}
          />
          {selectedFile && (
            <p className="text-sm text-muted-foreground">
              Selected: {selectedFile.name} ({formatFileSize(selectedFile.size)})
            </p>
          )}
        </div>

        {selectedFile && (
          <>
            <div className="space-y-2">
              <Label htmlFor="notes">Notes (Optional)</Label>
              <Textarea
                id="notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Add notes about this image..."
                rows={3}
                disabled={uploadMutation.isPending}
              />
            </div>

            {uploadMutation.isPending && uploadProgress > 0 && (
              <div className="space-y-2">
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Uploading...</span>
                  <span>{uploadProgress}%</span>
                </div>
                <Progress value={uploadProgress} />
              </div>
            )}

            <Button
              onClick={handleUpload}
              disabled={uploadMutation.isPending}
              className="w-full font-light tracking-wide"
            >
              {uploadMutation.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Uploading...
                </>
              ) : (
                <>
                  <Upload className="mr-2 h-4 w-4" />
                  Upload Image
                </>
              )}
            </Button>
          </>
        )}
      </CardContent>
    </Card>
  );
}

