export interface Device {
  id: string;
  name: string;
  type: 'android' | 'ios' | 'windows' | 'mac';
  status: 'online' | 'offline';
  lastSeen: string;
  socketId?: string;
}

export interface Message {
  id: string;
  deviceId: string;
  sender: string;
  content: string;
  timestamp: string;
  type: 'incoming' | 'outgoing';
}

export interface FileTransfer {
  id: string;
  name: string;
  size: number;
  progress: number;
  status: 'pending' | 'uploading' | 'completed' | 'failed';
  type: 'upload' | 'download';
  timestamp: string;
}

export interface User {
  uid: string;
  email: string;
  displayName?: string;
  photoURL?: string;
  role: 'user' | 'admin';
}
