import React from "react";
import {
  User,
  Key,
  CreditCard,
  Bell,
  Shield,
  Coins,
  Zap,
  Copy,
  RefreshCw,
  Trash2,
  ExternalLink,
  CheckCircle2,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function SettingsContent() {
  return (
    <div className="p-4 md:p-8 max-w-5xl mx-auto space-y-10">
      {/* --- HEADER SECTION --- */}
      <div className="flex flex-col gap-2">
        <h2 className="text-3xl font-bold tracking-tight">Settings</h2>
        <p className="text-muted-foreground">
          Manage your account, API access, and billing preferences.
        </p>
      </div>

      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList className="bg-muted/50 border border-border">
          <TabsTrigger value="profile" className="gap-2">
            <User className="h-4 w-4" /> Profile
          </TabsTrigger>
          <TabsTrigger value="billing" className="gap-2">
            <Coins className="h-4 w-4" /> Credits & Billing
          </TabsTrigger>
          <TabsTrigger value="api" className="gap-2">
            <Key className="h-4 w-4" /> API Keys
          </TabsTrigger>
          <TabsTrigger value="security" className="gap-2">
            <Shield className="h-4 w-4" /> Security
          </TabsTrigger>
        </TabsList>

        {/* --- PROFILE SECTION --- */}
        <TabsContent value="profile" className="space-y-6">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>Public Profile</CardTitle>
              <CardDescription>
                How other users will see you on the platform.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center gap-6">
                <div className="h-20 w-20 rounded-full bg-primary/10 border-2 border-dashed border-primary/30 flex items-center justify-center text-primary font-bold text-xl">
                  AR
                </div>
                <Button variant="outline" size="sm">
                  Change Avatar
                </Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Full Name</label>
                  <Input defaultValue="Alex Rivera" className="bg-muted/20" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Email Address</label>
                  <Input
                    defaultValue="alex@nexus-ai.com"
                    className="bg-muted/20"
                  />
                </div>
              </div>
              <Button className="bg-primary hover:bg-primary/90">
                Update Profile
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* --- CREDITS & BILLING --- */}
        <TabsContent value="billing" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="md:col-span-2 bg-card border-border border-l-4 border-l-primary">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5 text-primary fill-primary" /> Credit
                  Balance
                </CardTitle>
                <CardDescription>
                  Your credits reset on the 1st of every month.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex justify-between items-end">
                  <div className="space-y-1">
                    <span className="text-4xl font-bold tabular-nums">
                      1,240
                    </span>
                    <span className="text-muted-foreground ml-2">
                      / 2,000 credits remaining
                    </span>
                  </div>
                  <Badge
                    variant="secondary"
                    className="text-primary bg-primary/10 border-primary/20"
                  >
                    Pro Plan
                  </Badge>
                </div>
                <Progress value={62} className="h-2 bg-muted" />
                <div className="grid grid-cols-2 gap-4 text-sm pt-2">
                  <div className="p-3 rounded-lg bg-muted/30">
                    <p className="text-muted-foreground">Video Minutes</p>
                    <p className="font-bold">45 / 120 mins</p>
                  </div>
                  <div className="p-3 rounded-lg bg-muted/30">
                    <p className="text-muted-foreground">AI Shorts Gen</p>
                    <p className="font-bold">88 / 250 clips</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-primary/5 border-primary/20 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Coins className="h-24 w-24" />
              </div>
              <CardHeader>
                <CardTitle className="text-lg text-primary">
                  Need more?
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Top up your credits to continue generating viral content.
                </p>
                <Button className="w-full bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20">
                  Buy Credits
                </Button>
                <Button
                  variant="link"
                  className="w-full text-xs text-muted-foreground"
                >
                  View Pricing Plans
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* --- API KEYS --- */}
        <TabsContent value="api" className="space-y-6">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>API Access</CardTitle>
              <CardDescription>
                Integrate Nexus AI directly into your custom workflows.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="p-4 rounded-lg bg-muted/50 border border-border space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-sm font-bold">Production Key</p>
                    <p className="text-xs text-muted-foreground font-mono italic">
                      sk_live_••••••••••••••••4e21
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="icon" className="h-8 w-8">
                      <Copy className="h-3 w-3" />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8 text-destructive"
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Button variant="outline" className="gap-2">
                  <RefreshCw className="h-4 w-4" /> Rotate Key
                </Button>
                <Button className="gap-2">
                  <Plus className="h-4 w-4" /> Create New Key
                </Button>
              </div>
              <Separator />
              <div className="flex items-center justify-between text-sm">
                <p className="text-muted-foreground flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-green-500" /> Webhook
                  active: https://api.yoursite.com/nexus-callback
                </p>
                <Button
                  variant="link"
                  className="text-primary text-xs flex items-center gap-1"
                >
                  View Docs <ExternalLink className="h-3 w-3" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* --- SECURITY --- */}
        <TabsContent value="security" className="space-y-6">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>Account Security</CardTitle>
              <CardDescription>
                Keep your account safe with two-factor authentication.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 border border-border rounded-lg bg-muted/20">
                <div className="space-y-1">
                  <p className="text-sm font-medium">
                    Two-factor Authentication
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Add an extra layer of security to your account.
                  </p>
                </div>
                <Badge className="bg-green-500/10 text-green-500 border-none">
                  Enabled
                </Badge>
              </div>
              <Button
                variant="outline"
                className="text-destructive border-destructive/20 hover:bg-destructive/10"
              >
                Delete Account
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

// Small helper for Lucide icons used but not imported
function Plus({ className }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </svg>
  );
}
