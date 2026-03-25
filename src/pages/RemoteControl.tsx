import React, { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { 
  Smartphone, 
  ChevronLeft, 
  Home, 
  Menu, 
  RotateCcw, 
  Power, 
  Volume2, 
  VolumeX, 
  Camera, 
  Settings,
  Maximize2,
  MousePointer2,
  Keyboard,
  Wifi,
  Battery,
  Signal
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "@/src/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/src/components/ui/Card";
import { Badge } from "@/src/components/ui/Badge";
import { Separator } from "@/src/components/ui/Separator";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/src/components/ui/Tooltip";
import { toast } from "sonner";
import { cn } from "@/src/lib/utils";

const RemoteControl: React.FC = () => {
  const { deviceId } = useParams<{ deviceId: string }>();
  const navigate = useNavigate();
  const [isConnecting, setIsConnecting] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [quality, setQuality] = useState<'low' | 'medium' | 'high'>('high');
  const [currentTime, setCurrentTime] = useState(new Date());
  const [batteryLevel, setBatteryLevel] = useState(85);
  
  // Simulated phone state
  const [isScreenOn, setIsScreenOn] = useState(true);
  const [activeApp, setActiveApp] = useState<string | null>(null);

  useEffect(() => {
    // Simulate connection delay
    const timer = setTimeout(() => {
      setIsConnecting(false);
      toast.success("Connected to device successfully");
    }, 1500);

    const timeInterval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => {
      clearTimeout(timer);
      clearInterval(timeInterval);
    };
  }, []);

  const handlePower = () => {
    setIsScreenOn(!isScreenOn);
    if (isScreenOn) {
      toast.info("Screen turned off");
    } else {
      toast.info("Screen turned on");
    }
  };

  const handleHome = () => {
    setActiveApp(null);
    toast.info("Returned to home screen");
  };

  const handleBack = () => {
    if (activeApp) {
      setActiveApp(null);
    } else {
      toast.info("Back button pressed");
    }
  };

  const handleScreenshot = () => {
    toast.success("Screenshot saved to gallery");
  };

  if (isConnecting) {
    return (
      <div className="h-full flex flex-col items-center justify-center space-y-4">
        <div className="relative">
          <Smartphone className="w-16 h-16 text-primary animate-pulse" />
          <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-background animate-ping"></div>
        </div>
        <div className="text-center">
          <h2 className="text-xl font-bold">Connecting to Device...</h2>
          <p className="text-muted-foreground">Establishing secure remote session for ID: {deviceId}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col lg:flex-row gap-6 overflow-hidden">
      {/* Phone Mirror Section */}
      <div className="flex-1 flex items-center justify-center bg-accent/20 rounded-xl p-4 relative overflow-hidden">
        <div className="relative group">
          {/* Phone Frame */}
          <div className="w-[320px] h-[640px] bg-black rounded-[40px] border-[8px] border-zinc-800 shadow-2xl relative overflow-hidden flex flex-col">
            {/* Notch */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-black rounded-b-2xl z-20 flex items-center justify-center gap-2">
              <div className="w-2 h-2 rounded-full bg-zinc-800"></div>
              <div className="w-12 h-1 rounded-full bg-zinc-800"></div>
            </div>

            {/* Screen Content */}
            <div className={cn(
              "flex-1 relative transition-all duration-500",
              isScreenOn ? "opacity-100" : "opacity-0 bg-black"
            )}>
              {/* Status Bar */}
              <div className="h-8 flex items-center justify-between px-6 text-[10px] font-bold text-white z-10">
                <span>{currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                <div className="flex items-center gap-1">
                  <Signal className="w-3 h-3" />
                  <Wifi className="w-3 h-3" />
                  <div className="flex items-center gap-0.5">
                    <span className="text-[8px]">{batteryLevel}%</span>
                    <Battery className="w-3 h-3" />
                  </div>
                </div>
              </div>

              {/* Home Screen / App Content */}
              <div className="absolute inset-0 pt-8 flex flex-col">
                <AnimatePresence mode="wait">
                  {!activeApp ? (
                    <motion.div 
                      key="home"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 1.1 }}
                      className="flex-1 p-4 grid grid-cols-4 gap-4 content-start"
                      style={{ 
                        backgroundImage: 'linear-gradient(to bottom, #4f46e5, #7c3aed)',
                      }}
                    >
                      {/* App Icons */}
                      {[
                        { name: 'Photos', color: 'bg-white', icon: '🖼️' },
                        { name: 'Messages', color: 'bg-green-500', icon: '💬' },
                        { name: 'Settings', color: 'bg-gray-500', icon: '⚙️' },
                        { name: 'Camera', color: 'bg-zinc-800', icon: '📷' },
                        { name: 'Browser', color: 'bg-blue-500', icon: '🌐' },
                        { name: 'Music', color: 'bg-pink-500', icon: '🎵' },
                        { name: 'Maps', color: 'bg-emerald-500', icon: '📍' },
                        { name: 'Files', color: 'bg-amber-500', icon: '📁' },
                      ].map((app) => (
                        <button 
                          key={app.name}
                          onClick={() => setActiveApp(app.name)}
                          className="flex flex-col items-center gap-1 group/app"
                        >
                          <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center text-xl shadow-lg transition-transform group-active/app:scale-90", app.color)}>
                            {app.icon}
                          </div>
                          <span className="text-[10px] text-white font-medium">{app.name}</span>
                        </button>
                      ))}
                    </motion.div>
                  ) : (
                    <motion.div 
                      key="app"
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: 20, opacity: 0 }}
                      className="flex-1 bg-white flex flex-col"
                    >
                      <div className="p-4 border-b flex items-center justify-between">
                        <h3 className="font-bold text-zinc-900">{activeApp}</h3>
                        <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => setActiveApp(null)}>
                          <ChevronLeft className="w-4 h-4" />
                        </Button>
                      </div>
                      <div className="flex-1 p-4 flex flex-col items-center justify-center text-zinc-400">
                        <div className="w-16 h-16 rounded-full bg-zinc-100 flex items-center justify-center mb-2">
                          <Settings className="w-8 h-8 animate-spin-slow" />
                        </div>
                        <p className="text-sm">Remote view of {activeApp}...</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Navigation Bar */}
              <div className="h-12 flex items-center justify-around px-8 bg-black/20 backdrop-blur-md">
                <Button variant="ghost" size="icon" className="text-white hover:bg-white/20" onClick={handleBack}>
                  <RotateCcw className="w-5 h-5" />
                </Button>
                <Button variant="ghost" size="icon" className="text-white hover:bg-white/20" onClick={handleHome}>
                  <Home className="w-5 h-5" />
                </Button>
                <Button variant="ghost" size="icon" className="text-white hover:bg-white/20">
                  <Menu className="w-5 h-5" />
                </Button>
              </div>
            </div>

            {/* Screen Off Overlay */}
            {!isScreenOn && (
              <div className="absolute inset-0 bg-black z-30 flex items-center justify-center">
                <Button 
                  variant="ghost" 
                  className="text-zinc-700 hover:text-zinc-500"
                  onClick={handlePower}
                >
                  <Power className="w-12 h-12" />
                </Button>
              </div>
            )}
          </div>

          {/* Side Buttons Simulation */}
          <div className="absolute -right-2 top-24 w-1 h-16 bg-zinc-700 rounded-l-md"></div>
          <div className="absolute -right-2 top-44 w-1 h-12 bg-zinc-700 rounded-l-md"></div>
          <div className="absolute -left-2 top-32 w-1 h-20 bg-zinc-700 rounded-r-md"></div>
        </div>

        {/* Floating Controls */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-background/80 backdrop-blur border p-2 rounded-full shadow-xl">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full" onClick={handlePower}>
                  <Power className={cn("w-4 h-4", isScreenOn ? "text-primary" : "text-muted-foreground")} />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Power</TooltipContent>
            </Tooltip>
            <Separator orientation="vertical" className="h-4" />
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full" onClick={() => setIsMuted(!isMuted)}>
                  {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </Button>
              </TooltipTrigger>
              <TooltipContent>{isMuted ? "Unmute" : "Mute"}</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full" onClick={handleScreenshot}>
                  <Camera className="w-4 h-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Screenshot</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full">
                  <Maximize2 className="w-4 h-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Fullscreen</TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      </div>

      {/* Controls Sidebar */}
      <div className="w-full lg:w-80 space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Device Info</CardTitle>
            <CardDescription>Real-time telemetry and status</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Status</span>
              <Badge variant="success">Connected</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Latency</span>
              <span className="text-sm font-mono text-green-500">24ms</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Quality</span>
              <div className="flex gap-1">
                {(['low', 'medium', 'high'] as const).map((q) => (
                  <Button 
                    key={q}
                    variant={quality === q ? "default" : "outline"}
                    size="sm"
                    className="h-6 px-2 text-[10px] capitalize"
                    onClick={() => setQuality(q)}
                  >
                    {q}
                  </Button>
                ))}
              </div>
            </div>
            <Separator />
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span>CPU Usage</span>
                <span>12%</span>
              </div>
              <div className="h-1 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-primary w-[12%]"></div>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span>Memory</span>
                <span>2.4GB / 8GB</span>
              </div>
              <div className="h-1 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-primary w-[30%]"></div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Input Methods</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-2">
            <Button variant="outline" className="flex-col h-20 gap-2">
              <MousePointer2 className="w-5 h-5" />
              <span className="text-xs">Touch Mode</span>
            </Button>
            <Button variant="outline" className="flex-col h-20 gap-2">
              <Keyboard className="w-5 h-5" />
              <span className="text-xs">Keyboard</span>
            </Button>
          </CardContent>
        </Card>

        <Button 
          variant="destructive" 
          className="w-full gap-2"
          onClick={() => navigate("/devices")}
        >
          <Power className="w-4 h-4" />
          Disconnect Session
        </Button>
      </div>
    </div>
  );
};

export default RemoteControl;
