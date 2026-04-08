import React from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Plus, Trash2, Save, Zap, MessageSquare, Bot } from "lucide-react";

export default function AutoDMSettings() {
  const [welcomeEnabled, setWelcomeEnabled] = React.useState(true);
  const [aiRepliesEnabled, setAiRepliesEnabled] = React.useState(true);

  const [templates, setTemplates] = React.useState([
    { id: 1, keyword: "price", reply: "Our pricing starts at $19/mo. Check our website for more details!" },
    { id: 2, keyword: "help", reply: "Sure! How can I assist you today?" },
  ]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Automation Settings</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm">Configure your auto-replies and welcome messages.</p>
        </div>
        <Button className="bg-purple-600 hover:bg-purple-700 text-white gap-2">
          <Save size={18} />
          Save Changes
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-blue-500/10 text-blue-500">
                    <MessageSquare size={20} />
                  </div>
                  <div>
                    <CardTitle>Welcome Message</CardTitle>
                    <CardDescription>Sent automatically to new followers.</CardDescription>
                  </div>
                </div>
                <Switch checked={welcomeEnabled} onCheckedChange={setWelcomeEnabled} />
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Message Template</Label>
                <textarea 
                  className="w-full min-h-[100px] p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 focus:ring-2 focus:ring-purple-500 outline-none transition-all"
                  placeholder="Hey {username}! Thanks for following. How can I help you today?"
                />
                <p className="text-[10px] text-slate-500">Use {"{username}"} to personalize the message.</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex-1 space-y-2">
                  <Label>Delay (seconds)</Label>
                  <Input type="number" defaultValue={30} className="rounded-xl" />
                </div>
                <div className="flex-1 space-y-2">
                  <Label>Max per day</Label>
                  <Input type="number" defaultValue={50} className="rounded-xl" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-purple-500/10 text-purple-500">
                    <Zap size={20} />
                  </div>
                  <div>
                    <CardTitle>Keyword Triggers</CardTitle>
                    <CardDescription>Auto-reply based on specific keywords in messages.</CardDescription>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="gap-2 rounded-full">
                  <Plus size={16} />
                  Add New
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {templates.map((template) => (
                  <div key={template.id} className="flex items-start gap-4 p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 group">
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="bg-purple-500/10 text-purple-500 border-purple-500/20">
                          {template.keyword}
                        </Badge>
                      </div>
                      <p className="text-sm text-slate-600 dark:text-slate-300">{template.reply}</p>
                    </div>
                    <Button variant="ghost" size="icon" className="text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Trash2 size={18} />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-green-500/10 text-green-500">
                    <Bot size={20} />
                  </div>
                  <CardTitle className="text-lg">AI Smart Reply</CardTitle>
                </div>
                <Switch checked={aiRepliesEnabled} onCheckedChange={setAiRepliesEnabled} />
              </div>
              <CardDescription>Use Gemini AI to generate context-aware replies for complex queries.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>AI Personality</Label>
                <select className="w-full p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 outline-none">
                  <option>Professional & Helpful</option>
                  <option>Friendly & Casual</option>
                  <option>Sales Focused</option>
                  <option>Technical Support</option>
                </select>
              </div>
              <div className="p-3 rounded-xl bg-purple-500/5 border border-purple-500/10">
                <p className="text-xs text-slate-500 leading-relaxed">
                  AI replies will only trigger when no keyword match is found and the confidence score is high.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm overflow-hidden">
            <div className="h-2 bg-gradient-to-r from-purple-600 to-pink-500" />
            <CardHeader>
              <CardTitle className="text-lg">Spam Protection</CardTitle>
              <CardDescription>Safety limits to keep your account safe.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm">Random Delay</span>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Human-like Typing</span>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Night Mode (Sleep)</span>
                <Switch defaultChecked />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
