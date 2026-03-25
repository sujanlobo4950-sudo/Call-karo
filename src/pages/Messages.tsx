import React, { useState, useRef, useEffect } from "react";
import { 
  Search, 
  Send, 
  MoreVertical, 
  Phone, 
  Video, 
  Image as ImageIcon, 
  Paperclip, 
  Smile,
  MessageSquare,
  Smartphone,
  CheckCheck,
  Clock
} from "lucide-react";
import { Button } from "@/src/components/ui/Button";
import { Input } from "@/src/components/ui/Input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/src/components/ui/Card";
import { ScrollArea } from "@/src/components/ui/ScrollArea";
import { Separator } from "@/src/components/ui/Separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/src/components/ui/Avatar";
import { Badge } from "@/src/components/ui/Badge";
import MessageItem from "@/src/components/MessageItem";
import { Message } from "@/src/types";
import { cn } from "@/src/lib/utils";
import { motion, AnimatePresence } from "motion/react";

const Messages: React.FC = () => {
  const [activeChat, setActiveChat] = useState<string | null>('1');
  const [newMessage, setNewMessage] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  const [chats, setChats] = useState([
    { id: '1', name: '+1 234 567 890', lastMessage: 'Hey, did you get the files?', time: '2m ago', unread: 2, online: true, device: 'Pixel 8 Pro' },
    { id: '2', name: 'Mom', lastMessage: 'Call me when you can', time: '1h ago', unread: 0, online: false, device: 'iPhone 15' },
    { id: '3', name: 'Work Group', lastMessage: 'Meeting at 3 PM', time: '3h ago', unread: 0, online: true, device: 'MacBook Pro' },
    { id: '4', name: 'John Doe', lastMessage: 'Thanks for the help!', time: 'Yesterday', unread: 0, online: false, device: 'Pixel 8 Pro' },
  ]);

  const [messages, setMessages] = useState<Message[]>([
    { id: 'm1', deviceId: '1', sender: '+1 234 567 890', content: 'Hey, did you get the files?', timestamp: new Date(Date.now() - 120000).toISOString(), type: 'incoming' },
    { id: 'm2', deviceId: '1', sender: 'Me', content: 'Yes, just downloading them now.', timestamp: new Date(Date.now() - 60000).toISOString(), type: 'outgoing' },
    { id: 'm3', deviceId: '1', sender: '+1 234 567 890', content: 'Great! Let me know if you need anything else.', timestamp: new Date().toISOString(), type: 'incoming' },
  ]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const msg: Message = {
      id: Date.now().toString(),
      deviceId: '1',
      sender: 'Me',
      content: newMessage,
      timestamp: new Date().toISOString(),
      type: 'outgoing'
    };

    setMessages([...messages, msg]);
    setNewMessage("");
  };

  const activeChatData = chats.find(c => c.id === activeChat);

  return (
    <div className="h-[calc(100vh-12rem)] flex gap-6">
      {/* Chat List */}
      <Card className="w-80 flex flex-col shrink-0 overflow-hidden">
        <CardHeader className="p-4 space-y-4">
          <div className="flex items-center justify-between">
            <CardTitle className="text-xl">Messages</CardTitle>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <MoreVertical className="w-4 h-4" />
            </Button>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search messages..." className="pl-9 h-9" />
          </div>
        </CardHeader>
        <ScrollArea className="flex-1">
          <div className="px-2 pb-4 space-y-1">
            {chats.map((chat) => (
              <button
                key={chat.id}
                onClick={() => setActiveChat(chat.id)}
                className={cn(
                  "w-full flex items-center gap-3 p-3 rounded-lg transition-all text-left group",
                  activeChat === chat.id ? "bg-primary text-primary-foreground" : "hover:bg-accent"
                )}
              >
                <div className="relative shrink-0">
                  <Avatar className="w-12 h-12 border-2 border-background">
                    <AvatarFallback>{chat.name[0].toUpperCase()}</AvatarFallback>
                  </Avatar>
                  {chat.online && (
                    <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-background"></span>
                  )}
                </div>
                <div className="flex-1 overflow-hidden">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-semibold text-sm truncate">{chat.name}</span>
                    <span className={cn(
                      "text-[10px]",
                      activeChat === chat.id ? "text-primary-foreground/70" : "text-muted-foreground"
                    )}>{chat.time}</span>
                  </div>
                  <p className={cn(
                    "text-xs truncate",
                    activeChat === chat.id ? "text-primary-foreground/80" : "text-muted-foreground"
                  )}>{chat.lastMessage}</p>
                </div>
                {chat.unread > 0 && (
                  <Badge variant="destructive" className="h-5 min-w-5 px-1.5 flex items-center justify-center rounded-full">
                    {chat.unread}
                  </Badge>
                )}
              </button>
            ))}
          </div>
        </ScrollArea>
      </Card>

      {/* Chat Window */}
      <Card className="flex-1 flex flex-col overflow-hidden">
        {activeChatData ? (
          <>
            <CardHeader className="p-4 border-b flex flex-row items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <Avatar className="w-10 h-10">
                  <AvatarFallback>{activeChatData.name[0].toUpperCase()}</AvatarFallback>
                </Avatar>
                <div>
                  <CardTitle className="text-base">{activeChatData.name}</CardTitle>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Badge variant="secondary" className="h-4 px-1 text-[10px] gap-1 font-normal">
                      <Smartphone className="w-2.5 h-2.5" /> {activeChatData.device}
                    </Badge>
                    <span className="flex items-center gap-1">
                      <span className={cn("w-1.5 h-1.5 rounded-full", activeChatData.online ? "bg-green-500" : "bg-muted-foreground")}></span>
                      {activeChatData.online ? 'Online' : 'Offline'}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" className="h-9 w-9">
                  <Phone className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="icon" className="h-9 w-9">
                  <Video className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="icon" className="h-9 w-9">
                  <MoreVertical className="w-4 h-4" />
                </Button>
              </div>
            </CardHeader>
            
            <ScrollArea className="flex-1 p-4" ref={scrollRef}>
              <div className="flex flex-col">
                <div className="flex justify-center mb-6">
                  <Badge variant="secondary" className="font-normal text-[10px] uppercase tracking-wider">Today</Badge>
                </div>
                <AnimatePresence initial={false}>
                  {messages.map((msg) => (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <MessageItem message={msg} isOwn={msg.sender === 'Me'} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </ScrollArea>

            <div className="p-4 border-t bg-muted/30">
              <form onSubmit={handleSendMessage} className="flex items-center gap-2">
                <div className="flex items-center gap-1 mr-2">
                  <Button type="button" variant="ghost" size="icon" className="h-9 w-9 text-muted-foreground">
                    <Paperclip className="w-5 h-5" />
                  </Button>
                  <Button type="button" variant="ghost" size="icon" className="h-9 w-9 text-muted-foreground">
                    <ImageIcon className="w-5 h-5" />
                  </Button>
                  <Button type="button" variant="ghost" size="icon" className="h-9 w-9 text-muted-foreground">
                    <Smile className="w-5 h-5" />
                  </Button>
                </div>
                <Input 
                  placeholder="Type a message..." 
                  className="flex-1 bg-background border-none shadow-none focus-visible:ring-1"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                />
                <Button type="submit" size="icon" className="h-9 w-9 shrink-0" disabled={!newMessage.trim()}>
                  <Send className="w-4 h-4" />
                </Button>
              </form>
              <div className="flex items-center gap-4 mt-2 px-2 text-[10px] text-muted-foreground">
                <span className="flex items-center gap-1"><CheckCheck className="w-3 h-3" /> Delivered</span>
                <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> Syncing with {activeChatData.device}</span>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
            <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mb-6">
              <MessageSquare className="w-10 h-10 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-bold">Select a conversation</h3>
            <p className="text-muted-foreground max-w-xs mt-2">
              Choose a contact from the list on the left to start messaging through your connected devices.
            </p>
          </div>
        )}
      </Card>
    </div>
  );
};

export default Messages;
