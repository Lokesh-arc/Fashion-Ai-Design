import { useState } from 'react';
import { useListVisualInputs, useDeleteVisualInput } from '../../hooks/useQueries';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { formatFileSize, formatTimestamp } from '../../constants/uploads';
import { toast } from 'sonner';
import { Loader2, Trash2, Image as ImageIcon } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

export default function VisualInputsList() {
  const { data: visualInputs, isLoading } = useListVisualInputs();
  const deleteMutation = useDeleteVisualInput();

  const handleDelete = async (id: string) => {
    try {
      await deleteMutation.mutateAsync(id);
      toast.success('Image deleted successfully');
    } catch (error) {
      toast.error('Failed to delete image');
      console.error(error);
    }
  };

  if (isLoading) {
    return (
      <Card>
        <CardContent className="py-16 flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </CardContent>
      </Card>
    );
  }

  if (!visualInputs || visualInputs.length === 0) {
    return (
      <Card className="shadow-soft">
        <CardContent className="py-16 text-center">
          <ImageIcon className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
          <p className="text-muted-foreground font-light">No visual inputs uploaded yet</p>
          <p className="text-sm text-muted-foreground font-light mt-2">
            Upload images to enhance your recommendations
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="fashion-subheading">Your Visual Inputs</h2>
      <div className="grid md:grid-cols-2 gap-4">
        {visualInputs.map((input) => (
          <Card key={input.id} className="shadow-soft overflow-hidden">
            <div className="aspect-video bg-muted relative">
              <img
                src={input.blob.getDirectURL()}
                alt={input.name}
                className="w-full h-full object-cover"
              />
            </div>
            <CardContent className="p-4 space-y-3">
              <div className="space-y-1">
                <h3 className="font-medium truncate">{input.name}</h3>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Badge variant="outline" className="text-xs">
                    {formatFileSize(Number(input.size))}
                  </Badge>
                  <span>•</span>
                  <span>{formatTimestamp(input.createdAt)}</span>
                </div>
              </div>

              {input.notes && (
                <p className="text-sm text-muted-foreground line-clamp-2">{input.notes}</p>
              )}

              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button
                    variant="destructive"
                    size="sm"
                    className="w-full font-light"
                    disabled={deleteMutation.isPending}
                  >
                    <Trash2 className="mr-2 h-4 w-4" />
                    Delete
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Delete Image</AlertDialogTitle>
                    <AlertDialogDescription>
                      Are you sure you want to delete this image? This action cannot be undone.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={() => handleDelete(input.id)}>
                      Delete
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

