import React from "react";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Users, 
  MessageCircle, 
  TrendingUp, 
  Clock,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from "recharts";

const data = [
  { name: "Mon", messages: 400, replies: 240 },
  { name: "Tue", messages: 300, replies: 139 },
  { name: "Wed", messages: 200, replies: 980 },
  { name: "Thu", messages: 278, replies: 390 },
  { name: "Fri", messages: 189, replies: 480 },
  { name: "Sat", messages: 239, replies: 380 },
  { name: "Sun", messages: 349, replies: 430 },
];

export default function Dashboard() {
  const stats = [
    { label: "Total Followers", value: "12.5k", change: "+12%", icon: Users, color: "text-blue-500", bg: "bg-blue-500/10" },
    { label: "Messages Sent", value: "1,284", change: "+8%", icon: MessageCircle, color: "text-purple-500", bg: "bg-purple-500/10" },
    { label: "Reply Rate", value: "94.2%", change: "+2%", icon: TrendingUp, color: "text-green-500", bg: "bg-green-500/10" },
    { label: "Avg. Response", value: "1.2m", change: "-5%", icon: Clock, color: "text-orange-500", bg: "bg-orange-500/10" },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <Card key={i} className="border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={cn("p-2 rounded-lg", stat.bg)}>
                  <stat.icon className={stat.color} size={20} />
                </div>
                <Badge variant={stat.change.startsWith("+") ? "default" : "destructive"} className="bg-green-500/10 text-green-500 border-none">
                  {stat.change}
                </Badge>
              </div>
              <p className="text-sm text-slate-500 dark:text-slate-400">{stat.label}</p>
              <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Engagement Overview</CardTitle>
            <CardDescription>Messages sent vs replies received over the last 7 days.</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorMessages" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.1} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#64748b" }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#64748b" }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: "#0f172a", border: "none", borderRadius: "8px", color: "#f8fafc" }}
                  itemStyle={{ color: "#8b5cf6" }}
                />
                <Area type="monotone" dataKey="messages" stroke="#8b5cf6" fillOpacity={1} fill="url(#colorMessages)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest automated interactions.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[1, 2, 3, 4].map((_, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={`https://picsum.photos/seed/${i}/32/32`} />
                    <AvatarFallback>U</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">user_name_{i}</p>
                    <p className="text-xs text-slate-500 truncate">Auto-replied to "Hello!"</p>
                  </div>
                  <span className="text-[10px] text-slate-400">2m ago</span>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4 border-slate-200 dark:border-slate-800">
              View All Activity
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
