import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  Send, 
  MoreVertical, 
  Image as ImageIcon, 
  Smile,
  Bot,
  CheckCheck
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function ChatInbox() {
  const [selectedChat, setSelectedChat] = React.useState(1);
  const [message, setMessage] = React.useState("");

  const chats = [
    { id: 1, name: "alex_design", lastMsg: "How much for the logo?", time: "2m", unread: 2, online: true },
    { id: 2, name: "sarah_k", lastMsg: "Thanks for the help!", time: "15m", unread: 0, online: false },
    { id: 3, name: "tech_guru", lastMsg: "Is the bot active?", time: "1h", unread: 0, online: true },
    { id: 4, name: "marketing_pro", lastMsg: "Let's collaborate!", time: "3h", unread: 0, online: false },
  ];

  const messages = [
    { id: 1, text: "Hello! I saw your profile and I'm interested in your services.", sender: "them", time: "10:00 AM" },
    { id: 2, text: "Hey there! Thanks for reaching out. What specifically are you looking for?", sender: "me", time: "10:05 AM" },
    { id: 3, text: "I need a new logo for my startup. How much do you charge?", sender: "them", time: "10:10 AM" },
    { id: 4, text: "Our logo packages start at $200. Would you like to see our portfolio?", sender: "me", time: "10:12 AM", isAuto: true },
  ];

  return (
    <div className="h-[calc(100vh-12rem)] flex gap-6">
      {/* Chat List */}
      <Card className="w-80 flex flex-col border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm overflow-hidden">
        <div className="p-4 border-b border-slate-200 dark:border-slate-800">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <Input placeholder="Search chats..." className="pl-10 rounded-xl bg-slate-100 dark:bg-slate-800 border-none" />
          </div>
        </div>
        <ScrollArea className="flex-1">
          <div className="p-2 space-y-1">
            {chats.map((chat) => (
              <button
                key={chat.id}
                onClick={() => setSelectedChat(chat.id)}
                className={cn(
                  "w-full flex items-center gap-3 p-3 rounded-xl transition-all duration-200",
                  selectedChat === chat.id 
                    ? "bg-purple-600 text-white shadow-md shadow-purple-500/20" 
                    : "hover:bg-slate-100 dark:hover:bg-slate-800"
                )}
              >
                <div className="relative">
                  <Avatar className="h-10 w-10 border-2 border-transparent group-hover:border-purple-500">
                    <AvatarImage src={`https://picsum.photos/seed/${chat.id}/40/40`} />
                    <AvatarFallback>{chat.name[0].toUpperCase()}</AvatarFallback>
                  </Avatar>
                  {chat.online && (
                    <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white dark:border-slate-900 rounded-full" />
                  )}
                </div>
                <div className="flex-1 min-w-0 text-left">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold truncate">{chat.name}</p>
                    <span className={cn("text-[10px]", selectedChat === chat.id ? "text-purple-100" : "text-slate-400")}>{chat.time}</span>
                  </div>
                  <p className={cn("text-xs truncate", selectedChat === chat.id ? "text-purple-100" : "text-slate-500")}>{chat.lastMsg}</p>
                </div>
                {chat.unread > 0 && selectedChat !== chat.id && (
                  <Badge className="bg-purple-500 text-white border-none h-5 w-5 flex items-center justify-center p-0 rounded-full">
                    {chat.unread}
                  </Badge>
                )}
              </button>
            ))}
          </div>
        </ScrollArea>
      </Card>

      {/* Chat Window */}
      <Card className="flex-1 flex flex-col border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm overflow-hidden">
        {/* Chat Header */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-white/50 dark:bg-slate-900/50">
          <div className="flex items-center gap-3">
            <Avatar>
              <AvatarImage src={`https://picsum.photos/seed/${selectedChat}/40/40`} />
              <AvatarFallback>U</AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm font-bold">{chats.find(c => c.id === selectedChat)?.name}</p>
              <p className="text-[10px] text-green-500 flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                Active now
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="text-slate-400">
              <Bot size={20} />
            </Button>
            <Button variant="ghost" size="icon" className="text-slate-400">
              <MoreVertical size={20} />
            </Button>
          </div>
        </div>

        {/* Messages Area */}
        <ScrollArea className="flex-1 p-6">
          <div className="space-y-6">
            {messages.map((msg) => (
              <div key={msg.id} className={cn("flex flex-col", msg.sender === "me" ? "items-end" : "items-start")}>
                <div className={cn(
                  "max-w-[70%] p-4 rounded-2xl relative group",
                  msg.sender === "me" 
                    ? "bg-purple-600 text-white rounded-tr-none" 
                    : "bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-tl-none"
                )}>
                  {msg.isAuto && (
                    <Badge variant="outline" className="absolute -top-3 -right-3 bg-slate-900 text-[8px] h-5 px-1.5 border-slate-700 text-purple-400 gap-1">
                      <Bot size={10} />
                      AI AUTO
                    </Badge>
                  )}
                  <p className="text-sm leading-relaxed">{msg.text}</p>
                </div>
                <div className="flex items-center gap-1 mt-1 px-1">
                  <span className="text-[10px] text-slate-400">{msg.time}</span>
                  {msg.sender === "me" && <CheckCheck size={12} className="text-purple-500" />}
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>

        {/* Input Area */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50">
          <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 p-2 rounded-2xl">
            <Button variant="ghost" size="icon" className="text-slate-400 shrink-0">
              <Smile size={20} />
            </Button>
            <Button variant="ghost" size="icon" className="text-slate-400 shrink-0">
              <ImageIcon size={20} />
            </Button>
            <Input 
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type a message..." 
              className="border-none bg-transparent focus-visible:ring-0 placeholder:text-slate-500" 
            />
            <Button 
              className={cn(
                "rounded-xl shrink-0 transition-all duration-300",
                message.trim() ? "bg-purple-600 text-white w-12" : "bg-slate-200 dark:bg-slate-700 text-slate-400 w-10"
              )}
              size="icon"
            >
              <Send size={18} />
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
