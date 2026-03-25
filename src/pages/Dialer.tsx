import React, { useState, useEffect, useRef } from "react";
import { 
  Phone, 
  PhoneCall, 
  PhoneOff, 
  Play, 
  Pause, 
  Square, 
  Plus, 
  Trash2, 
  Clock,
  Delete,
  Hash,
  Star,
  Smartphone,
  CheckCircle2,
  AlertCircle,
  RefreshCw
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/src/lib/utils";
import { Button } from "@/src/components/ui/Button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/src/components/ui/Card";
import { Input } from "@/src/components/ui/Input";
import { Progress } from "@/src/components/ui/Progress";
import { Badge } from "@/src/components/ui/Badge";
import { ScrollArea } from "@/src/components/ui/ScrollArea";
import { Separator } from "@/src/components/ui/Separator";
import { toast } from "sonner";
import { Device } from "@/src/types";

interface DialingQueueItem {
  id: string;
  number: string;
  status: 'pending' | 'dialing' | 'completed' | 'failed';
}

const Dialer: React.FC = () => {
  const [currentNumber, setCurrentNumber] = useState("");
  const [queue, setQueue] = useState<DialingQueueItem[]>([]);
  const [intervalTime, setIntervalTime] = useState(5); // seconds
  const [isAutoDialing, setIsAutoDialing] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(-1);
  const [countdown, setCountdown] = useState(0);
  
  // Device selection state
  const [devices] = useState<Device[]>([
    { id: '1', name: 'Pixel 8 Pro', type: 'android', status: 'online', lastSeen: new Date().toISOString() },
    { id: '2', name: 'iPhone 15', type: 'ios', status: 'offline', lastSeen: new Date(Date.now() - 86400000).toISOString() },
    { id: '5', name: 'iPad Air', type: 'ios', status: 'online', lastSeen: new Date().toISOString() },
  ]);
  const [selectedDeviceId, setSelectedDeviceId] = useState<string | null>(null);
  const [isSyncing, setIsSyncing] = useState(false);

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const countdownRef = useRef<NodeJS.Timeout | null>(null);

  const selectedDevice = devices.find(d => d.id === selectedDeviceId);

  const dialPad = [
    "1", "2", "3",
    "4", "5", "6",
    "7", "8", "9",
    "*", "0", "#"
  ];

  const handleDialPadClick = (val: string) => {
    setCurrentNumber(prev => prev + val);
  };

  const handleBackspace = () => {
    setCurrentNumber(prev => prev.slice(0, -1));
  };

  const addToQueue = () => {
    if (!currentNumber) return;
    const newItem: DialingQueueItem = {
      id: Math.random().toString(36).substr(2, 9),
      number: currentNumber,
      status: 'pending'
    };
    setQueue(prev => [...prev, newItem]);
    setCurrentNumber("");
    toast.success(`Added ${currentNumber} to queue`);
  };

  const removeFromQueue = (id: string) => {
    setQueue(prev => prev.filter(item => item.id !== id));
  };

  const clearQueue = () => {
    setQueue([]);
    stopAutoDialing();
  };

  const startAutoDialing = () => {
    if (!selectedDeviceId) {
      toast.error("Please select a device first");
      return;
    }
    if (selectedDevice?.status === 'offline') {
      toast.error("Selected device is offline");
      return;
    }
    if (queue.length === 0) {
      toast.error("Queue is empty");
      return;
    }
    setIsAutoDialing(true);
    setIsPaused(false);
    setCurrentIndex(0);
    processNextInQueue(0);
  };

  const pauseAutoDialing = () => {
    setIsPaused(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    if (countdownRef.current) clearInterval(countdownRef.current);
  };

  const resumeAutoDialing = () => {
    setIsPaused(false);
    processNextInQueue(currentIndex);
  };

  const stopAutoDialing = () => {
    setIsAutoDialing(false);
    setIsPaused(false);
    setCurrentIndex(-1);
    setCountdown(0);
    setIsSyncing(false);
    if (timerRef.current) clearTimeout(timerRef.current);
    if (countdownRef.current) clearInterval(countdownRef.current);
  };

  const processNextInQueue = (index: number) => {
    if (index >= queue.length) {
      toast.success("Auto dialing completed");
      stopAutoDialing();
      return;
    }

    setCurrentIndex(index);
    setIsSyncing(true);
    
    // Update status to dialing
    setQueue(prev => prev.map((item, i) => 
      i === index ? { ...item, status: 'dialing' } : item
    ));

    // Simulate syncing with device (1.5s)
    timerRef.current = setTimeout(() => {
      setIsSyncing(false);
      toast.info(`Call pushed to ${selectedDevice?.name}`);

      // Simulate a call duration (3 seconds)
      timerRef.current = setTimeout(() => {
        // Mark as completed
        setQueue(prev => prev.map((item, i) => 
          i === index ? { ...item, status: 'completed' } : item
        ));

        const nextIndex = index + 1;
        if (nextIndex < queue.length) {
          // Start countdown for interval
          setCountdown(intervalTime);
          countdownRef.current = setInterval(() => {
            setCountdown(prev => {
              if (prev <= 1) {
                if (countdownRef.current) clearInterval(countdownRef.current);
                return 0;
              }
              return prev - 1;
            });
          }, 1000);

          timerRef.current = setTimeout(() => {
            processNextInQueue(nextIndex);
          }, intervalTime * 1000);
        } else {
          toast.success("All calls completed");
          stopAutoDialing();
        }
      }, 3000);
    }, 1500);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (countdownRef.current) clearInterval(countdownRef.current);
    };
  }, []);

  const currentDialingItem = currentIndex >= 0 ? queue[currentIndex] : null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 max-w-6xl mx-auto">
      {/* Dial Pad Section */}
      <div className="lg:col-span-5 space-y-6">
        <Card className="border-none shadow-lg bg-card/50 backdrop-blur">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Smartphone className="w-5 h-5 text-primary" />
              Select Device
            </CardTitle>
            <CardDescription>Choose a phone to sync calls with</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {devices.filter(d => d.type === 'android' || d.type === 'ios').map((device) => (
              <button
                key={device.id}
                onClick={() => !isAutoDialing && setSelectedDeviceId(device.id)}
                className={cn(
                  "w-full flex items-center justify-between p-3 rounded-lg border transition-all",
                  selectedDeviceId === device.id 
                    ? "border-primary bg-primary/5 ring-1 ring-primary" 
                    : "border-transparent bg-accent/30 hover:bg-accent/50",
                  isAutoDialing && "opacity-50 cursor-not-allowed"
                )}
              >
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center",
                    device.status === 'online' ? "bg-green-100 text-green-600" : "bg-muted text-muted-foreground"
                  )}>
                    <Smartphone className="w-4 h-4" />
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-medium">{device.name}</p>
                    <p className="text-[10px] text-muted-foreground uppercase">{device.type}</p>
                  </div>
                </div>
                {device.status === 'online' ? (
                  <Badge variant="success" className="h-5 text-[10px]">Online</Badge>
                ) : (
                  <Badge variant="secondary" className="h-5 text-[10px]">Offline</Badge>
                )}
              </button>
            ))}
          </CardContent>
        </Card>

        <Card className="border-none shadow-lg bg-card/50 backdrop-blur">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Phone className="w-5 h-5 text-primary" />
              Dial Pad
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="relative">
              <Input 
                value={currentNumber}
                onChange={(e) => setCurrentNumber(e.target.value)}
                placeholder="Enter number..."
                className="text-2xl font-mono text-center h-16 tracking-widest"
              />
              {currentNumber && (
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="absolute right-2 top-1/2 -translate-y-1/2"
                  onClick={handleBackspace}
                >
                  <Delete className="w-5 h-5" />
                </Button>
              )}
            </div>

            <div className="grid grid-cols-3 gap-4">
              {dialPad.map((val) => (
                <motion.button
                  key={val}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleDialPadClick(val)}
                  className="h-16 rounded-full bg-accent hover:bg-primary hover:text-primary-foreground flex flex-col items-center justify-center transition-colors"
                >
                  <span className="text-xl font-semibold">{val}</span>
                  {val === "0" && <span className="text-[10px] opacity-50">+</span>}
                </motion.button>
              ))}
            </div>

            <div className="flex gap-4">
              <Button 
                className="flex-1 h-12 gap-2 bg-green-600 hover:bg-green-700 text-white"
                onClick={() => {
                  if (!currentNumber) return;
                  if (!selectedDeviceId) {
                    toast.error("Please select a device first");
                    return;
                  }
                  toast.info(`Syncing with ${selectedDevice?.name}...`);
                  setTimeout(() => {
                    toast.success(`Dialing ${currentNumber} on your phone!`);
                  }, 1500);
                }}
              >
                <PhoneCall className="w-5 h-5" />
                Call
              </Button>
              <Button 
                variant="outline" 
                className="flex-1 h-12 gap-2"
                onClick={addToQueue}
              >
                <Plus className="w-5 h-5" />
                Add to Queue
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Queue Section */}
      <div className="lg:col-span-7 space-y-6">
        <Card className="border-none shadow-lg bg-card/50 backdrop-blur h-full flex flex-col">
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <div>
              <CardTitle className="flex items-center gap-2">
                <PhoneCall className="w-5 h-5 text-primary" />
                Auto Dialing Queue
              </CardTitle>
              <CardDescription>Manage your automated calling list</CardDescription>
            </div>
            <div className="flex gap-2">
              {!isAutoDialing ? (
                <Button 
                  size="sm" 
                  className="gap-2 bg-primary"
                  onClick={startAutoDialing}
                  disabled={queue.length === 0}
                >
                  <Play className="w-4 h-4" />
                  Start
                </Button>
              ) : (
                <>
                  {isPaused ? (
                    <Button size="sm" variant="outline" className="gap-2" onClick={resumeAutoDialing}>
                      <Play className="w-4 h-4" />
                      Resume
                    </Button>
                  ) : (
                    <Button size="sm" variant="outline" className="gap-2" onClick={pauseAutoDialing}>
                      <Pause className="w-4 h-4" />
                      Pause
                    </Button>
                  )}
                  <Button size="sm" variant="destructive" className="gap-2" onClick={stopAutoDialing}>
                    <Square className="w-4 h-4" />
                    Stop
                  </Button>
                </>
              )}
              <Button size="sm" variant="ghost" className="text-muted-foreground" onClick={clearQueue}>
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="flex-1 min-h-0">
            {isAutoDialing && currentDialingItem && (
              <div className="mb-6 p-4 rounded-lg bg-primary/10 border border-primary/20 space-y-3">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "w-10 h-10 rounded-full flex items-center justify-center text-primary-foreground",
                      isSyncing ? "bg-amber-500 animate-pulse" : "bg-primary animate-pulse"
                    )}>
                      {isSyncing ? <RefreshCw className="w-5 h-5 animate-spin" /> : <PhoneCall className="w-5 h-5" />}
                    </div>
                    <div>
                      <p className="text-sm font-medium">
                        {isSyncing ? `Syncing with ${selectedDevice?.name}...` : "Currently Dialing"}
                      </p>
                      <p className="text-xl font-mono font-bold">{currentDialingItem.number}</p>
                    </div>
                  </div>
                  {countdown > 0 && (
                    <Badge variant="outline" className="gap-1 font-mono">
                      Next in {countdown}s
                    </Badge>
                  )}
                </div>
                <Progress value={isPaused || isSyncing ? 0 : 100} className="h-1" />
              </div>
            )}

            <div className="mb-4 space-y-2">
              <div className="flex justify-between text-sm">
                <label className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  Interval between calls
                </label>
                <span className="font-mono font-bold text-primary">{intervalTime}s</span>
              </div>
              <input 
                type="range" 
                min="1" 
                max="60" 
                value={intervalTime}
                onChange={(e) => setIntervalTime(parseInt(e.target.value))}
                className="w-full accent-primary"
                disabled={isAutoDialing}
              />
            </div>

            <ScrollArea className="h-[350px] pr-4">
              <div className="space-y-2">
                {queue.length === 0 ? (
                  <div className="h-40 flex flex-col items-center justify-center text-muted-foreground border-2 border-dashed rounded-lg">
                    <PhoneOff className="w-8 h-8 mb-2 opacity-20" />
                    <p>Queue is empty</p>
                  </div>
                ) : (
                  queue.map((item, index) => (
                    <div 
                      key={item.id}
                      className={cn(
                        "flex items-center justify-between p-3 rounded-lg border transition-all",
                        currentIndex === index ? "border-primary bg-primary/5 shadow-sm" : "border-transparent bg-accent/30"
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-mono text-muted-foreground w-4">{index + 1}</span>
                        <p className="font-mono font-medium">{item.number}</p>
                        <Badge 
                          variant={
                            item.status === 'completed' ? 'secondary' : 
                            item.status === 'dialing' ? 'default' : 
                            'outline'
                          }
                          className="text-[10px] h-5"
                        >
                          {item.status}
                        </Badge>
                      </div>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-8 w-8 text-muted-foreground hover:text-destructive"
                        onClick={() => removeFromQueue(item.id)}
                        disabled={isAutoDialing && currentIndex === index}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  ))
                )}
              </div>
            </ScrollArea>
          </CardContent>
          <CardFooter className="border-t bg-accent/10 py-3">
            <div className="flex justify-between w-full text-xs text-muted-foreground">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3 h-3 text-green-500" />
                <span>Syncing with: {selectedDevice?.name || "None"}</span>
              </div>
              <span>Completed: {queue.filter(i => i.status === 'completed').length} / {queue.length}</span>
            </div>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
};

export default Dialer;
