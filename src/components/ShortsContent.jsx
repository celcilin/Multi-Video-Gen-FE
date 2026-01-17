import React from "react";
import {
  Play,
  Clock,
  FileText,
  Sparkles,
  Share2,
  TrendingUp,
  Linkedin,
  Video,
  Scissors,
  Languages,
  Music,
  Image as ImageIcon,
  BarChart3,
  BrainCircuit,
  Target,
  Zap,
  Download,
  Copy,
  ExternalLink,
  ChevronRight,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

// Dummy Data with Pexels URLs
const aiGeneratedShorts = [
  {
    id: 1,
    title: "The Secret to SaaS Growth",
    viralScore: 94,
    duration: "0:58",
    retention: "88%",
    reach: "1.2M",
    img: "https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=400&h=711&fit=crop",
  },
  {
    id: 2,
    title: "Why AI is changing code",
    viralScore: 88,
    duration: "0:45",
    retention: "72%",
    reach: "450K",
    img: "https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=400&h=711&fit=crop",
  },
  {
    id: 3,
    title: "Founders' Biggest Mistakes",
    viralScore: 91,
    duration: "0:52",
    retention: "84%",
    reach: "890K",
    img: "https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=400&h=711&fit=crop",
  },
  {
    id: 4,
    title: "Future of Work 2026",
    viralScore: 75,
    duration: "0:30",
    retention: "60%",
    reach: "120K",
    img: "https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=400&h=711&fit=crop",
  },
];

const linkedinPosts = [
  {
    id: 1,
    title: "🚀 SaaS Architecture in 2026: The Moat is Changing.",
    body: ` Most founders think AI is the final destination. It's not. It's the starting line. In our latest masterclass, we break down why deployment speed is the only metric that matters... 
    Most founders think AI is the final destination. It's not. It's the starting line. In our latest masterclass, we break down why deployment speed is the only metric that matters...
    Most founders think AI is the final destination. It's not. It's the starting line. In our latest masterclass, we break down why deployment speed is the only metric that matters...
    Most founders think AI is the final destination. It's not. It's the starting line. In our latest masterclass, we break down why deployment speed is the only metric that matters...
    Most founders think AI is the final destination. It's not. It's the starting line. In our latest masterclass, we break down why deployment speed is the only metric that matters...
    Most founders think AI is the final destination. It's not. It's the starting line. In our latest masterclass, we break down why deployment speed is the only metric that matters...
    Most founders think AI is the final destination. It's not. It's the starting line. In our latest masterclass, we break down why deployment speed is the only metric that matters...
    Most founders think AI is the final destination. It's not. It's the starting line. In our latest masterclass, we break down why deployment speed is the only metric that matters...`,
    tags: "#SaaS #ProductStrategy #AI2026",
    img: "https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: 2,
    title: "💡 Why 'Perfect' is the enemy of 'Published'",
    body: "We analyzed 500+ viral tech shorts. The common thread? Authenticity over high-production value. Stop waiting for the perfect studio setup and start sharing your raw insights.",
    tags: "#ContentCreation #FounderTips #ViralMarketing",
    img: "https://images.pexels.com/photos/7006947/pexels-photo-7006947.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
];

export default function ShortsContent() {
  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-12 pb-20">
      {/* --- SECTION 1: SOURCE VIDEO --- */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-primary font-semibold">
            <Video className="h-5 w-5" />
            <span>Master Workspace</span>
          </div>
          <Badge variant="outline" className="border-primary/30 text-primary">
            AI Analysis Complete
          </Badge>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2 overflow-hidden border-border bg-card/50 shadow-2xl">
            <div className="aspect-video bg-black relative group m-3">
              <img
                src="https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg?auto=compress&cs=tinysrgb&w=1260"
                className="absolute inset-0 w-full h-full rounded-md object-cover opacity-60"
                alt="Main video"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="h-16 w-16 rounded-full bg-primary/20 backdrop-blur-md border border-primary/50 flex items-center justify-center text-primary cursor-pointer hover:scale-110 transition-transform z-10">
                  <Play className="h-8 w-8 fill-current" />
                </div>
              </div>
              <div className="absolute bottom-4 left-4 flex gap-2 z-10">
                <Badge className="bg-black/80 border-none">1080p</Badge>
                <Badge className="bg-black/80 border-none">08:42</Badge>
              </div>
            </div>
          </Card>

          <Card className="border-border bg-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2 text-muted-foreground uppercase tracking-widest">
                <Languages className="h-4 w-4" /> Smart Transcript
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[330px] pr-4">
                <div className="space-y-4 text-sm leading-relaxed">
                  <p>
                    <span className="text-primary font-mono mr-2">00:12</span>{" "}
                    "The fundamental shift in SaaS isn't just about AI
                    integration..."
                  </p>
                  <p>
                    <span className="text-primary font-mono mr-2">01:45</span>{" "}
                    "Most founders forget that the user experience is the
                    moat..."
                  </p>
                  <p>
                    <span className="text-primary font-mono mr-2">03:20</span>{" "}
                    "High-growth startups focus on these three specific
                    metrics..."
                  </p>
                  <p>
                    <span className="text-primary font-mono mr-2">03:20</span>{" "}
                    "High-growth startups focus on these three specific
                    metrics..."
                  </p>
                  <p>
                    <span className="text-primary font-mono mr-2">03:20</span>{" "}
                    "High-growth startups focus on these three specific
                    metrics..."
                  </p>
                  <p>
                    <span className="text-primary font-mono mr-2">03:20</span>{" "}
                    "High-growth startups focus on these three specific
                    metrics..."
                  </p>
                </div>
              </ScrollArea>
              <Separator className="my-4" />
              <Button
                variant="ghost"
                className="w-full text-xs gap-2 border border-dashed hover:bg-primary/5"
              >
                <Copy className="h-3 w-3" /> Copy Full Transcript
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* --- SECTION 2: AI SHORTS SCROLLER --- */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <Scissors className="h-5 w-5 text-primary" /> Generated AI Shorts
          </h3>
        </div>

        <ScrollArea className="w-full whitespace-nowrap rounded-xl pb-4">
          <div className="flex w-max space-x-6">
            {aiGeneratedShorts.map((short) => (
              <Card
                key={short.id}
                className="w-[400px] bg-card border-border overflow-hidden inline-block align-top shadow-lg group"
              >
                <div className="flex h-full">
                  <div className="w-36 m-2 aspect-[9/16] bg-muted relative shrink-0 overflow-hidden">
                    <img
                      src={short.img}
                      className="object-cover rounded-md w-full h-full transition-transform group-hover:scale-105"
                      alt="Short preview"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                      <Play className="h-8 w-8 text-white" />
                    </div>
                    <Badge className="absolute top-2 left-2 bg-black text-white border-none text-[10px]">
                      {short.viralScore}% VIRAL
                    </Badge>
                  </div>

                  <div className="flex-1 p-4 flex flex-col justify-between whitespace-normal">
                    <div>
                      <h4 className="font-bold text-sm leading-tight mb-1">
                        {short.title}
                      </h4>
                      <div className="flex gap-3 text-[10px] text-muted-foreground mb-3">
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" /> {short.duration}
                        </span>
                        <span className="flex items-center gap-1">
                          <Target className="h-3 w-3" /> {short.retention}
                        </span>
                      </div>
                      <div className="p-2 bg-muted/50 rounded text-[10px] border border-border italic">
                        "High density hook. Predicted reach: {short.reach}"
                      </div>
                    </div>
                    <div className="flex gap-2 mt-4">
                      <Button
                        size="sm"
                        className="flex-1 text-[11px] h-8 gap-1"
                      >
                        <Download className="h-3 w-3" /> Save
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="h-8 w-8 p-0"
                      >
                        <Share2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </section>

      {/* --- SECTION 3: LINKEDIN & THUMBNAILS --- */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* LinkedIn Section */}
        <section className="space-y-6">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <Linkedin className="h-5 w-5 text-[#0A66C2]" /> LinkedIn Post Drafts
          </h3>

          <ScrollArea className="h-[890px] pr-4">
            <div className="space-y-6">
              {linkedinPosts.map((post) => (
                <Card
                  key={post.id}
                  className="bg-[#1b1f23] border-[#30363d] shadow-xl overflow-hidden"
                >
                  <CardHeader className="flex flex-row items-center gap-3 p-4 space-y-0">
                    <div className="h-10 w-10 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center font-bold text-primary">
                      AR
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-sm font-semibold text-white">
                        Alex Rivera
                      </CardTitle>
                      <CardDescription className="text-[10px] text-gray-400">
                        AI Strategist • 1h
                      </CardDescription>
                    </div>
                  </CardHeader>
                  <CardContent className="p-4 pt-0 space-y-4">
                    <div className="space-y-2">
                      <p className="text-sm text-gray-200 font-bold tracking-tight">
                        {post.title}
                      </p>
                      <p className="text-xs text-gray-300 leading-relaxed">
                        {post.body}
                      </p>
                      <p className="text-xs text-blue-400 font-medium">
                        {post.tags}
                      </p>
                    </div>
                    <img
                      src={post.img}
                      className="w-full aspect-video object-cover rounded-md border border-white/5"
                      alt="Post preview"
                    />
                    <div className="flex gap-2 border-t border-[#30363d] pt-4 mt-2">
                      <Button className="flex-1 text-xs bg-[#0A66C2] h-8">
                        Post to Feed
                      </Button>
                      <Button
                        variant="ghost"
                        className="text-xs text-gray-400 h-8 hover:bg-white/5 hover:text-white"
                      >
                        Copy Copy
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </ScrollArea>
        </section>

        {/* Thumbnails Section */}
        <section className="space-y-6">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <ImageIcon className="h-5 w-5 text-primary" /> Smart Thumbnails
          </h3>
          <div className="grid grid-cols-2 gap-4">
            {[
              "https://images.pexels.com/photos/3183183/pexels-photo-3183183.jpeg?auto=compress&cs=tinysrgb&w=400",
              "https://images.pexels.com/photos/3182773/pexels-photo-3182773.jpeg?auto=compress&cs=tinysrgb&w=400",
              "https://images.pexels.com/photos/7006948/pexels-photo-7006948.jpeg?auto=compress&cs=tinysrgb&w=400",
              "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=400",
            ].map((url, i) => (
              <Card
                key={i}
                className="group overflow-hidden bg-card border-border"
              >
                <div className="aspect-video relative m-2">
                  <img
                    src={url}
                    className="object-cover w-full rounded-md h-full transition-transform group-hover:scale-105"
                    alt="Thumbnail"
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Button size="sm" variant="secondary" className="h-8 gap-2">
                      <Download className="h-3 w-3" /> Download
                    </Button>
                  </div>
                </div>
                <div className="p-2 flex justify-between items-center text-[10px] text-muted-foreground">
                  <span>Frame 0{i + 1}</span>
                  <span className="font-mono">00:0{i + 1}:45</span>
                </div>
              </Card>
            ))}
          </div>
          <Card className="bg-primary/5 border-primary/20 p-6 text-center border-dashed">
            <BrainCircuit className="h-8 w-8 text-primary mx-auto mb-3" />
            <h4 className="font-bold text-sm">Need more variations?</h4>
            <p className="text-xs text-muted-foreground mb-4">
              Our AI can generate custom YouTube-style thumbnails.
            </p>
            <Button
              size="sm"
              variant="outline"
              className="border-primary/30 text-primary"
            >
              Regenerate Asset Pack
            </Button>
          </Card>
        </section>
      </div>
    </div>
  );
}
