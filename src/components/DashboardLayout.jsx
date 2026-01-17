import React from "react";
import {
  LayoutDashboard,
  Users,
  Package,
  Settings,
  LogOut,
  Menu,
  Search,
  Bell,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";

const navItems = [
  { name: "Overview", icon: <LayoutDashboard className="h-4 w-4" /> },
  { name: "Customers", icon: <Users className="h-4 w-4" /> }, // This will open Shorts
  { name: "Products", icon: <Package className="h-4 w-4" /> },
  { name: "Settings", icon: <Settings className="h-4 w-4" /> },
];

export default function DashboardLayout({ children, activeTab, setActiveTab }) {
  return (
    <div className="dark flex min-h-screen w-full bg-background text-foreground">
      {/* --- DESKTOP SIDEBAR --- */}
      <aside className="hidden w-64 border-r border-border bg-card md:flex flex-col sticky top-0 h-screen">
        <div className="flex h-16 items-center border-b border-border px-6">
          <span className="font-bold text-xl tracking-tight text-primary">
            NEXUS
          </span>
        </div>
        <nav className="flex-1 px-4 py-6 space-y-2">
          {navItems.map((item) => (
            <Button
              key={item.name}
              variant={activeTab === item.name ? "secondary" : "ghost"}
              className={`w-full justify-start gap-3 transition-colors ${
                activeTab === item.name
                  ? "bg-primary/10 text-primary"
                  : "hover:bg-primary/10 hover:text-primary"
              }`}
              onClick={() => setActiveTab(item.name)}
            >
              {item.icon} {item.name}
            </Button>
          ))}
        </nav>
        <div className="p-4 border-t border-border">
          <Button
            variant="ghost"
            className="w-full justify-start gap-3 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
          >
            <LogOut className="h-4 w-4" /> Logout
          </Button>
        </div>
      </aside>

      <div className="flex flex-col flex-1 min-w-0">
        <header className="flex h-16 items-center gap-4 border-b border-border bg-card/50 backdrop-blur-md px-4 md:px-6 sticky top-0 z-10">
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="md:hidden shrink-0 border-border"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="left"
              className="dark w-72 bg-background p-0 border-r border-border flex flex-col"
            >
              <div className="p-6 border-b border-border">
                <SheetTitle className="text-primary font-bold">
                  NEXUS
                </SheetTitle>
              </div>
              <nav className="flex-1 p-4 space-y-2">
                {navItems.map((item) => (
                  <Button
                    key={item.name}
                    variant={activeTab === item.name ? "secondary" : "ghost"}
                    className="w-full justify-start gap-3"
                    onClick={() => setActiveTab(item.name)}
                  >
                    {item.icon} {item.name}
                  </Button>
                ))}
              </nav>
            </SheetContent>
          </Sheet>

          <div className="flex-1 flex items-center max-w-sm relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search..."
              className="pl-10 bg-muted/20 border-border focus-visible:ring-primary h-9 w-full"
            />
          </div>

          <div className="flex items-center gap-4 ml-auto">
            <div className="h-9 w-9 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center font-bold text-primary">
              JD
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
