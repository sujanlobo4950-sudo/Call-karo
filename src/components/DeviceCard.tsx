import React from "react";
import { Link } from "react-router-dom";
import { Smartphone, Monitor, Laptop, Tablet, MoreVertical, Power, RefreshCw, Trash2 } from "lucide-react";
import { Device } from "@/src/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/src/components/ui/Card";
import { Badge } from "@/src/components/ui/Badge";
import { Button } from "@/src/components/ui/Button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/src/components/ui/DropdownMenu";
import { cn } from "@/src/lib/utils";

interface DeviceCardProps {
  device: Device;
  onAction?: (action: string, deviceId: string) => void;
}

const DeviceCard: React.FC<DeviceCardProps> = ({ device, onAction }) => {
  const getIcon = (type: Device['type']) => {
    switch (type) {
      case 'android':
      case 'ios':
        return Smartphone;
      case 'windows':
      case 'mac':
        return Laptop;
      default:
        return Monitor;
    }
  };

  const Icon = getIcon(device.type);

  return (
    <Card className="group hover:border-primary transition-all duration-300">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div className="flex items-center gap-3">
          <div className={cn(
            "w-10 h-10 rounded-full flex items-center justify-center",
            device.status === 'online' ? "bg-green-100 text-green-600" : "bg-muted text-muted-foreground"
          )}>
            <Icon className="w-6 h-6" />
          </div>
          <div>
            <CardTitle className="text-base">{device.name}</CardTitle>
            <CardDescription className="text-xs uppercase tracking-wider">{device.type}</CardDescription>
          </div>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <MoreVertical className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => onAction?.('refresh', device.id)}>
              <RefreshCw className="w-4 h-4 mr-2" /> Refresh
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onAction?.('restart', device.id)}>
              <Power className="w-4 h-4 mr-2" /> Restart
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onAction?.('delete', device.id)} className="text-destructive">
              <Trash2 className="w-4 h-4 mr-2" /> Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </CardHeader>
      <CardContent className="pb-4">
        <div className="flex items-center justify-between text-sm">
          <Badge variant={device.status === 'online' ? 'success' : 'secondary'}>
            {device.status}
          </Badge>
          <span className="text-xs text-muted-foreground">
            {device.status === 'online' ? 'Active now' : `Last seen: ${new Date(device.lastSeen).toLocaleDateString()}`}
          </span>
        </div>
      </CardContent>
      <CardFooter className="grid grid-cols-2 gap-2">
        <Button 
          variant="outline" 
          size="sm" 
          className="w-full" 
          disabled={device.status === 'offline'}
          asChild
        >
          <Link to={`/remote-control/${device.id}`}>
            Remote Control
          </Link>
        </Button>
        <Button variant="outline" size="sm" className="w-full" disabled={device.status === 'offline'}>
          File Transfer
        </Button>
      </CardFooter>
    </Card>
  );
};

export default DeviceCard;
