import React from "react";
import {
  DollarSign,
  Users,
  CreditCard,
  Activity,
  Upload,
  Play,
  Clock,
  FileText,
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

const dummyVideos = [
  {
    id: 1,
    title: "Q4 Strategy Review",
    duration: "18:20",
    date: "Yesterday",
    size: "840 MB",
  },
  {
    id: 2,
    title: "Product Demo v2.1",
    duration: "04:15",
    date: "3 days ago",
    size: "120 MB",
  },
  {
    id: 3,
    title: "User Interview #42",
    duration: "32:00",
    date: "1 week ago",
    size: "2.4 GB",
  },
];

export default function DashboardContent() {
  return (
    <div className="p-4 md:p-8 max-w-6xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold tracking-tight">Overview</h2>
        <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
          + New Project
        </Button>
      </div>

      <Tabs defaultValue="analytics" className="space-y-6">
        <TabsList className="bg-muted/50 border border-border">
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="media">Media & Videos</TabsTrigger>
        </TabsList>

        <TabsContent value="analytics" className="space-y-6">
          {/* KPI Row */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <StatsCard
              title="Revenue"
              value="$12,231"
              icon={<DollarSign className="h-4 w-4" />}
              color="text-green-500"
            />
            <StatsCard
              title="Active Users"
              value="+573"
              icon={<Users className="h-4 w-4" />}
              color="text-blue-500"
            />
            <StatsCard
              title="Sales"
              value="+124"
              icon={<CreditCard className="h-4 w-4" />}
              color="text-purple-500"
            />
            <StatsCard
              title="Server Load"
              value="14%"
              icon={<Activity className="h-4 w-4" />}
              color="text-orange-500"
            />
          </div>

          {/* Upload Dropzone */}
          <Card className="border-dashed border-2 border-border bg-card/30">
            <CardContent className="flex flex-col items-center justify-center py-10">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <Upload className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold text-lg">Upload content</h3>
              <p className="text-sm text-muted-foreground mb-4 text-center">
                Drag and drop files to your dashboard
              </p>
              <Button variant="secondary" size="sm">
                Select Files
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="media" className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold">Library</h3>
            <Badge variant="outline">{dummyVideos.length} Videos</Badge>
          </div>

          <div className="grid gap-4">
            {dummyVideos.map((video) => (
              <Card
                key={video.id}
                className="overflow-hidden bg-card border-border hover:border-primary/50 transition-all group"
              >
                <CardContent className="p-0 flex flex-col sm:flex-row">
                  {/* Left Side: Thumbnail Mockup */}
                  <div className="w-full sm:w-56 h-32 bg-muted relative flex items-center justify-center shrink-0">
                    <Play className="h-8 w-8 text-primary/50 group-hover:text-primary transition-colors" />
                    <span className="absolute bottom-2 right-2 bg-black/70 text-[10px] px-1.5 py-0.5 rounded text-white font-mono">
                      {video.duration}
                    </span>
                  </div>
                  {/* Right Side: Details */}
                  <div className="flex-1 p-5 flex flex-col justify-center">
                    <div className="flex justify-between items-start">
                      <h4 className="font-bold text-lg">{video.title}</h4>
                      <Badge variant="secondary">{video.size}</Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mt-3">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" /> {video.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <FileText className="h-3 w-3" /> MP4
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function StatsCard({ title, value, icon, color }) {
  return (
    <Card className="bg-card border-border">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <div className={color}>{icon}</div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
      </CardContent>
    </Card>
  );
}
