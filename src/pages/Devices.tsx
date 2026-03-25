import React, { useState } from "react";
import { 
  Smartphone, 
  Plus, 
  Search, 
  Filter, 
  RefreshCw, 
  Laptop, 
  Monitor, 
  Tablet,
  Wifi,
  Globe,
  Usb,
  ChevronRight,
  ChevronLeft,
  CheckCircle2
} from "lucide-react";
import { Button } from "@/src/components/ui/Button";
import { Input } from "@/src/components/ui/Input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/src/components/ui/Card";
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogFooter, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from "@/src/components/ui/Dialog";
import { Separator } from "@/src/components/ui/Separator";
import DeviceCard from "@/src/components/DeviceCard";
import { Device } from "@/src/types";
import { motion, AnimatePresence } from "motion/react";
import { toast } from "sonner";
import { cn } from "@/src/lib/utils";

const Devices: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [addStep, setAddStep] = useState(1);
  const [newDeviceName, setNewDeviceName] = useState("");
  const [newDeviceType, setNewDeviceType] = useState<Device['type']>('android');
  const [connectionMethod, setConnectionMethod] = useState<'wifi' | 'remote' | 'usb'>('wifi');
  
  const [devices, setDevices] = useState<Device[]>([
    { id: '1', name: 'Pixel 8 Pro', type: 'android', status: 'online', lastSeen: new Date().toISOString() },
    { id: '2', name: 'iPhone 15', type: 'ios', status: 'offline', lastSeen: new Date(Date.now() - 86400000).toISOString() },
    { id: '3', name: 'MacBook Pro', type: 'mac', status: 'online', lastSeen: new Date().toISOString() },
    { id: '4', name: 'Windows Desktop', type: 'windows', status: 'offline', lastSeen: new Date(Date.now() - 172800000).toISOString() },
    { id: '5', name: 'iPad Air', type: 'ios', status: 'online', lastSeen: new Date().toISOString() },
  ]);

  const filteredDevices = devices.filter(device => 
    device.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddDevice = () => {
    if (!newDeviceName.trim()) {
      toast.error("Please enter a device name");
      return;
    }

    const newDevice: Device = {
      id: Math.random().toString(36).substr(2, 9),
      name: newDeviceName,
      type: newDeviceType,
      status: 'online',
      lastSeen: new Date().toISOString()
    };

    setDevices(prev => [newDevice, ...prev]);
    setNewDeviceName("");
    setAddStep(1);
    setIsAddDialogOpen(false);
    toast.success(`${newDeviceName} connected via ${connectionMethod.toUpperCase()}`);
  };

  const nextStep = () => {
    if (addStep === 1 && !newDeviceName.trim()) {
      toast.error("Please enter a device name");
      return;
    }
    setAddStep(prev => prev + 1);
  };

  const prevStep = () => setAddStep(prev => prev - 1);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Devices</h1>
          <p className="text-muted-foreground">Manage and monitor all your connected hardware.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon">
            <RefreshCw className="w-4 h-4" />
          </Button>
          
          <Dialog open={isAddDialogOpen} onOpenChange={(open) => {
            setIsAddDialogOpen(open);
            if (!open) setAddStep(1);
          }}>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Plus className="w-4 h-4" /> Add New Device
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle>
                  {addStep === 1 ? "Device Details" : "Connection Mechanism"}
                </DialogTitle>
                <DialogDescription>
                  {addStep === 1 
                    ? "Enter the basic information for your new device." 
                    : "Choose how you want to connect your device to Call Karo."}
                </DialogDescription>
              </DialogHeader>

              <AnimatePresence mode="wait">
                {addStep === 1 ? (
                  <motion.div 
                    key="step1"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="grid gap-4 py-4"
                  >
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Device Name</label>
                      <Input 
                        placeholder="e.g. My Samsung S24" 
                        value={newDeviceName}
                        onChange={(e) => setNewDeviceName(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Device Type</label>
                      <div className="grid grid-cols-2 gap-2">
                        {[
                          { id: 'android', label: 'Android', icon: Smartphone },
                          { id: 'ios', label: 'iPhone/iPad', icon: Tablet },
                          { id: 'windows', label: 'Windows', icon: Monitor },
                          { id: 'mac', label: 'macOS', icon: Laptop },
                        ].map((type) => (
                          <Button
                            key={type.id}
                            variant={newDeviceType === type.id ? "default" : "outline"}
                            className="justify-start gap-2"
                            onClick={() => setNewDeviceType(type.id as Device['type'])}
                          >
                            <type.icon className="w-4 h-4" />
                            {type.label}
                          </Button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div 
                    key="step2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="grid gap-4 py-4"
                  >
                    <div className="space-y-4">
                      {[
                        { 
                          id: 'wifi', 
                          title: 'Wi-Fi Network', 
                          icon: Wifi, 
                          desc: 'Both phone and PC must be on the same local Wi-Fi. App detects devices automatically.' 
                        },
                        { 
                          id: 'remote', 
                          title: 'Remote Connection', 
                          icon: Globe, 
                          desc: 'Sign in to the same Call Karo account. Works over the Internet even on different networks.' 
                        },
                        { 
                          id: 'usb', 
                          title: 'USB Connection', 
                          icon: Usb, 
                          desc: 'Direct connection via USB cable. Required for advanced remote control features.' 
                        },
                      ].map((method) => (
                        <button
                          key={method.id}
                          onClick={() => setConnectionMethod(method.id as any)}
                          className={cn(
                            "w-full text-left p-4 rounded-xl border-2 transition-all flex gap-4",
                            connectionMethod === method.id 
                              ? "border-primary bg-primary/5 ring-1 ring-primary" 
                              : "border-transparent bg-accent/30 hover:bg-accent/50"
                          )}
                        >
                          <div className={cn(
                            "w-10 h-10 rounded-full flex items-center justify-center shrink-0",
                            connectionMethod === method.id ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                          )}>
                            <method.icon className="w-5 h-5" />
                          </div>
                          <div className="space-y-1">
                            <div className="flex items-center justify-between">
                              <p className="font-bold text-sm">{method.title}</p>
                              {connectionMethod === method.id && <CheckCircle2 className="w-4 h-4 text-primary" />}
                            </div>
                            <p className="text-xs text-muted-foreground leading-relaxed">
                              {method.desc}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <DialogFooter className="flex justify-between sm:justify-between">
                {addStep === 2 ? (
                  <Button variant="ghost" onClick={prevStep} className="gap-2">
                    <ChevronLeft className="w-4 h-4" /> Back
                  </Button>
                ) : (
                  <div />
                )}
                
                {addStep === 1 ? (
                  <Button onClick={nextStep} className="gap-2">
                    Next <ChevronRight className="w-4 h-4" />
                  </Button>
                ) : (
                  <Button onClick={handleAddDevice} className="gap-2">
                    Connect Device
                  </Button>
                )}
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input 
                placeholder="Search devices by name..." 
                className="pl-9"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" className="gap-2">
                <Filter className="w-4 h-4" /> Filter
              </Button>
              <div className="flex items-center gap-1 bg-muted p-1 rounded-md">
                <Button variant="ghost" size="sm" className="h-7 px-3 bg-background shadow-sm">All</Button>
                <Button variant="ghost" size="sm" className="h-7 px-3">Online</Button>
                <Button variant="ghost" size="sm" className="h-7 px-3">Offline</Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredDevices.map((device, i) => (
          <motion.div
            key={device.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
          >
            <DeviceCard device={device} />
          </motion.div>
        ))}
        
        {filteredDevices.length === 0 && (
          <div className="col-span-full py-20 flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
              <Smartphone className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold">No devices found</h3>
            <p className="text-muted-foreground max-w-xs">
              We couldn't find any devices matching your search. Try a different term or add a new device.
            </p>
            <Button variant="outline" className="mt-6" onClick={() => setSearchQuery("")}>
              Clear Search
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Devices;
