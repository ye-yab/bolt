import React from 'react';
import { CloudOff, Wifi } from 'lucide-react';

interface OfflineIndicatorProps {
  isOffline: boolean;
  lastSync: string;
}

export const OfflineIndicator: React.FC<OfflineIndicatorProps> = ({
  isOffline,
  lastSync
}) => {
  return (
    <div className={`fixed top-4 right-4 z-50 p-3 rounded-full shadow-lg ${
      isOffline ? 'bg-red-500' : 'bg-green-500'
    } text-white`}>
      <div className="flex items-center space-x-2">
        {isOffline ? (
          <CloudOff className="w-5 h-5" />
        ) : (
          <Wifi className="w-5 h-5" />
        )}
        <span className="text-sm font-bold">
          {isOffline ? 'Offline' : 'Online'}
        </span>
      </div>
      {isOffline && (
        <div className="text-xs opacity-80 mt-1">
          Last sync: {lastSync}
        </div>
      )}
    </div>
  );
};