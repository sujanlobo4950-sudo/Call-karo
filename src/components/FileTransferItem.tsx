import React from "react";
import { File as FileIcon, Download, Upload, CheckCircle, XCircle, Clock } from "lucide-react";
import { FileTransfer } from "@/src/types";
import { Progress } from "@/src/components/ui/Progress";
import { cn } from "@/src/lib/utils";

interface FileTransferItemProps {
  transfer: FileTransfer;
  onCancel?: (id: string) => void;
}

const FileTransferItem: React.FC<FileTransferItemProps> = ({ transfer, onCancel }) => {
  const formatSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getStatusIcon = (status: FileTransfer['status']) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'failed':
        return <XCircle className="w-4 h-4 text-destructive" />;
      case 'uploading':
        return <Clock className="w-4 h-4 text-primary animate-pulse" />;
      default:
        return <Clock className="w-4 h-4 text-muted-foreground" />;
    }
  };

  return (
    <div className="flex flex-col gap-2 p-3 border rounded-lg bg-card hover:bg-accent/50 transition-colors">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="w-8 h-8 rounded bg-muted flex items-center justify-center shrink-0">
            <FileIcon className="w-4 h-4 text-muted-foreground" />
          </div>
          <div className="overflow-hidden">
            <p className="text-sm font-medium truncate">{transfer.name}</p>
            <p className="text-xs text-muted-foreground">{formatSize(transfer.size)}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {transfer.type === 'upload' ? (
            <Upload className="w-4 h-4 text-primary" />
          ) : (
            <Download className="w-4 h-4 text-primary" />
          )}
          {getStatusIcon(transfer.status)}
        </div>
      </div>
      
      {transfer.status === 'uploading' && (
        <div className="space-y-1">
          <Progress value={transfer.progress} className="h-1" />
          <div className="flex justify-between text-[10px] text-muted-foreground">
            <span>{transfer.progress}%</span>
            <span>{formatSize((transfer.size * transfer.progress) / 100)} / {formatSize(transfer.size)}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default FileTransferItem;
