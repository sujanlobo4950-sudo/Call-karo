import React, { useState } from "react";
import { 
  Users, 
  Smartphone, 
  Activity, 
  ShieldCheck, 
  Search, 
  MoreVertical, 
  Filter, 
  Download,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Trash2,
  Lock,
  Unlock
} from "lucide-react";
import { Button } from "@/src/components/ui/Button";
import { Input } from "@/src/components/ui/Input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/src/components/ui/Card";
import { Badge } from "@/src/components/ui/Badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/src/components/ui/Avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/src/components/ui/Tabs";
import { ScrollArea } from "@/src/components/ui/ScrollArea";
import { Separator } from "@/src/components/ui/Separator";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from "@/src/components/ui/DropdownMenu";
import { cn } from "@/src/lib/utils";
import { motion } from "motion/react";

const Admin: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const stats = [
    { label: "Total Users", value: "1,240", icon: Users, color: "text-blue-500", bg: "bg-blue-50" },
    { label: "Active Devices", value: "3,842", icon: Smartphone, color: "text-green-500", bg: "bg-green-50" },
    { label: "Total Transfers", value: "45.2 TB", icon: Activity, color: "text-purple-500", bg: "bg-purple-50" },
    { label: "Security Alerts", value: "12", icon: ShieldCheck, color: "text-destructive", bg: "bg-red-50" },
  ];

  const users = [
    { id: '1', name: 'John Doe', email: 'john@example.com', status: 'active', role: 'admin', joined: '2024-01-15', devices: 3 },
    { id: '2', name: 'Jane Smith', email: 'jane@example.com', status: 'active', role: 'user', joined: '2024-02-20', devices: 5 },
    { id: '3', name: 'Bob Johnson', email: 'bob@example.com', status: 'suspended', role: 'user', joined: '2024-03-05', devices: 1 },
    { id: '4', name: 'Alice Brown', email: 'alice@example.com', status: 'active', role: 'user', joined: '2024-03-10', devices: 2 },
    { id: '5', name: 'Charlie Wilson', email: 'charlie@example.com', status: 'active', role: 'user', joined: '2024-03-12', devices: 4 },
  ];

  const logs = [
    { id: 1, type: 'auth', message: 'User login: john@example.com', time: '2 mins ago', status: 'success' },
    { id: 2, type: 'security', message: 'Failed login attempt: unknown IP', time: '15 mins ago', status: 'warning' },
    { id: 3, type: 'device', message: 'New device registered: Pixel 8 Pro', time: '1 hour ago', status: 'success' },
    { id: 4, type: 'system', message: 'Database backup completed', time: '3 hours ago', status: 'success' },
    { id: 5, type: 'security', message: 'Multiple failed logins: jane@example.com', time: '5 hours ago', status: 'error' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Admin Panel</h1>
          <p className="text-muted-foreground">Monitor system health, manage users, and review security logs.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="gap-2">
            <Download className="w-4 h-4" /> Export Data
          </Button>
          <Button className="gap-2">
            <ShieldCheck className="w-4 h-4" /> Security Audit
          </Button>
        </div>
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
                <div className="flex items-center gap-4">
                  <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center", stat.bg)}>
                    <stat.icon className={cn("w-6 h-6", stat.color)} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                    <h3 className="text-2xl font-bold">{stat.value}</h3>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <Tabs defaultValue="users" className="space-y-6">
        <TabsList className="bg-muted/50 p-1">
          <TabsTrigger value="users" className="gap-2">
            <Users className="w-4 h-4" /> Users
          </TabsTrigger>
          <TabsTrigger value="devices" className="gap-2">
            <Smartphone className="w-4 h-4" /> All Devices
          </TabsTrigger>
          <TabsTrigger value="logs" className="gap-2">
            <Activity className="w-4 h-4" /> Activity Logs
          </TabsTrigger>
          <TabsTrigger value="settings" className="gap-2">
            <Lock className="w-4 h-4" /> System Settings
          </TabsTrigger>
        </TabsList>

        <TabsContent value="users" className="space-y-4">
          <Card>
            <CardHeader className="p-4 border-b">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input 
                    placeholder="Search users by name or email..." 
                    className="pl-9"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" className="gap-2">
                    <Filter className="w-4 h-4" /> Filter
                  </Button>
                  <Button>Add User</Button>
                </div>
              </div>
            </CardHeader>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="border-b bg-muted/30">
                  <tr>
                    <th className="text-left p-4 font-medium">User</th>
                    <th className="text-left p-4 font-medium">Status</th>
                    <th className="text-left p-4 font-medium">Role</th>
                    <th className="text-left p-4 font-medium">Devices</th>
                    <th className="text-left p-4 font-medium">Joined</th>
                    <th className="text-right p-4 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user.id} className="border-b hover:bg-muted/20 transition-colors group">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <Avatar className="w-8 h-8">
                            <AvatarFallback>{user.name[0].toUpperCase()}</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium">{user.name}</p>
                            <p className="text-xs text-muted-foreground">{user.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="p-4">
                        <Badge variant={user.status === 'active' ? 'success' : 'destructive'} className="capitalize">
                          {user.status}
                        </Badge>
                      </td>
                      <td className="p-4">
                        <Badge variant="outline" className="capitalize">{user.role}</Badge>
                      </td>
                      <td className="p-4 font-medium">{user.devices}</td>
                      <td className="p-4 text-muted-foreground">{user.joined}</td>
                      <td className="p-4 text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <MoreVertical className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>Edit Profile</DropdownMenuItem>
                            <DropdownMenuItem>View Devices</DropdownMenuItem>
                            <DropdownMenuSeparator />
                            {user.status === 'active' ? (
                              <DropdownMenuItem className="text-destructive"><Lock className="w-4 h-4 mr-2" /> Suspend User</DropdownMenuItem>
                            ) : (
                              <DropdownMenuItem className="text-green-600"><Unlock className="w-4 h-4 mr-2" /> Activate User</DropdownMenuItem>
                            )}
                            <DropdownMenuItem className="text-destructive"><Trash2 className="w-4 h-4 mr-2" /> Delete User</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="logs" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>System Activity Logs</CardTitle>
              <CardDescription>Real-time audit trail of all system events.</CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[500px] pr-4">
                <div className="space-y-4">
                  {logs.map((log, i) => (
                    <div key={log.id} className="flex items-start gap-4 p-3 rounded-lg hover:bg-muted/30 transition-colors">
                      <div className={cn(
                        "w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-1",
                        log.status === 'success' ? "bg-green-100 text-green-600" :
                        log.status === 'warning' ? "bg-yellow-100 text-yellow-600" :
                        "bg-red-100 text-red-600"
                      )}>
                        {log.status === 'success' ? <CheckCircle2 className="w-4 h-4" /> :
                         log.status === 'warning' ? <AlertTriangle className="w-4 h-4" /> :
                         <AlertTriangle className="w-4 h-4" />}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-semibold capitalize">{log.type} Event</span>
                          <span className="text-xs text-muted-foreground flex items-center gap-1">
                            <Clock className="w-3 h-3" /> {log.time}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">{log.message}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Admin;
