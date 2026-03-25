import React, { useState, useEffect } from "react";
import { 
  Smartphone, 
  FileText as FileIcon, 
  MessageSquare, 
  Activity, 
  Plus, 
  ArrowUpRight, 
  ArrowDownRight,
  TrendingUp,
  Clock,
  CheckCircle2,
  AlertCircle
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/src/components/ui/Card";
import { Button } from "@/src/components/ui/Button";
import { Badge } from "@/src/components/ui/Badge";
import { ScrollArea } from "@/src/components/ui/ScrollArea";
import { Separator } from "@/src/components/ui/Separator";
import DeviceCard from "@/src/components/DeviceCard";
import FileTransferItem from "@/src/components/FileTransferItem";
import { Device, FileTransfer } from "@/src/types";
import { cn } from "@/src/lib/utils";
import { motion } from "motion/react";

const Dashboard: React.FC = () => {
  const [devices, setDevices] = useState<Device[]>([
    { id: '1', name: 'Pixel 8 Pro', type: 'android', status: 'online', lastSeen: new Date().toISOString() },
    { id: '2', name: 'iPhone 15', type: 'ios', status: 'offline', lastSeen: new Date(Date.now() - 86400000).toISOString() },
    { id: '3', name: 'MacBook Pro', type: 'mac', status: 'online', lastSeen: new Date().toISOString() },
  ]);

  const [transfers, setTransfers] = useState<FileTransfer[]>([
    { id: 't1', name: 'Vacation_Photos.zip', size: 1024 * 1024 * 45, progress: 100, status: 'completed', type: 'download', timestamp: new Date().toISOString() },
    { id: 't2', name: 'Project_Proposal.pdf', size: 1024 * 1024 * 2.5, progress: 45, status: 'uploading', type: 'upload', timestamp: new Date().toISOString() },
    { id: 't3', name: 'System_Log.txt', size: 1024 * 15, progress: 0, status: 'failed', type: 'download', timestamp: new Date().toISOString() },
  ]);

  const stats = [
    { label: "Total Devices", value: "3", icon: Smartphone, trend: "+1 this month", trendType: "up" },
    { label: "Files Transferred", value: "128", icon: FileIcon, trend: "+12% vs last week", trendType: "up" },
    { label: "Messages Sent", value: "1,240", icon: MessageSquare, trend: "-5% vs last week", trendType: "down" },
    { label: "Uptime", value: "99.9%", icon: Activity, trend: "Stable", trendType: "neutral" },
  ];

  const recentActivity = [
    { id: 1, type: 'device', action: 'connected', target: 'Pixel 8 Pro', time: '2 mins ago', icon: CheckCircle2, color: 'text-green-500' },
    { id: 2, type: 'file', action: 'downloaded', target: 'Vacation_Photos.zip', time: '15 mins ago', icon: FileIcon, color: 'text-blue-500' },
    { id: 3, type: 'message', action: 'received', target: 'SMS from +1 234 567 890', time: '1 hour ago', icon: MessageSquare, color: 'text-purple-500' },
    { id: 4, type: 'security', action: 'alert', target: 'New login from London, UK', time: '3 hours ago', icon: AlertCircle, color: 'text-destructive' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back! Here's what's happening with your devices.</p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" /> Add Device
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                    <stat.icon className="w-5 h-5" />
                  </div>
                  {stat.trendType === 'up' ? (
                    <Badge variant="success" className="bg-green-100 text-green-700 hover:bg-green-100 border-none">
                      <ArrowUpRight className="w-3 h-3 mr-1" /> {stat.trend}
                    </Badge>
                  ) : stat.trendType === 'down' ? (
                    <Badge variant="destructive" className="bg-red-100 text-red-700 hover:bg-red-100 border-none">
                      <ArrowDownRight className="w-3 h-3 mr-1" /> {stat.trend}
                    </Badge>
                  ) : (
                    <Badge variant="secondary" className="bg-gray-100 text-gray-700 hover:bg-gray-100 border-none">
                      {stat.trend}
                    </Badge>
                  )}
                </div>
                <div className="mt-4">
                  <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                  <h3 className="text-2xl font-bold">{stat.value}</h3>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Devices Section */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Smartphone className="w-5 h-5" /> Connected Devices
            </h2>
            <Button variant="link" className="text-primary">View All</Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {devices.map((device) => (
              <DeviceCard key={device.id} device={device} />
            ))}
          </div>

          <Card className="mt-6">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary" /> System Performance
              </CardTitle>
              <CardDescription>Real-time monitoring of your connected ecosystem.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[200px] flex items-center justify-center border-2 border-dashed rounded-lg bg-muted/50">
                <p className="text-muted-foreground italic">Performance chart visualization would go here</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar Sections */}
        <div className="space-y-6">
          {/* File Transfers */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <FileIcon className="w-5 h-5 text-primary" /> Recent Transfers
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {transfers.map((transfer) => (
                <FileTransferItem key={transfer.id} transfer={transfer} />
              ))}
              <Button variant="outline" className="w-full mt-2">View Transfer History</Button>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Clock className="w-5 h-5 text-primary" /> Recent Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[300px] pr-4">
                <div className="space-y-4">
                  {recentActivity.map((activity, i) => (
                    <div key={activity.id} className="flex gap-3">
                      <div className={cn("w-8 h-8 rounded-full bg-muted flex items-center justify-center shrink-0", activity.color)}>
                        <activity.icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1 overflow-hidden">
                        <p className="text-sm font-medium leading-none mb-1">
                          {activity.action.charAt(0).toUpperCase() + activity.action.slice(1)} {activity.target}
                        </p>
                        <p className="text-xs text-muted-foreground">{activity.time}</p>
                      </div>
                      {i < recentActivity.length - 1 && <Separator className="mt-4" />}
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
