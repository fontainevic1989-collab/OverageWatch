import { Link, useLocation } from "wouter";
import { 
  LayoutDashboard, 
  FileText, 
  Map, 
  Settings, 
  Search,
  Bell,
  Menu,
  DollarSign,
  PieChart
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const navigation = [
    { name: "Dashboard", href: "/", icon: LayoutDashboard },
    { name: "Overage Leads", href: "/leads", icon: DollarSign },
    { name: "County Records", href: "/records", icon: FileText },
    { name: "Analytics", href: "/analytics", icon: PieChart },
    { name: "Territories", href: "/map", icon: Map },
  ];

  const SidebarContent = () => (
    <div className="flex h-full flex-col bg-sidebar text-sidebar-foreground">
      <div className="flex h-14 items-center border-b border-sidebar-border px-4 lg:h-[60px] lg:px-6">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <div className="flex h-8 w-8 items-center justify-center rounded bg-primary text-primary-foreground">
            <DollarSign className="h-5 w-5" />
          </div>
          <span className="text-lg tracking-tight">OverageScout</span>
        </Link>
      </div>
      
      <div className="flex-1 overflow-auto py-4">
        <nav className="grid items-start px-2 text-sm font-medium lg:px-4 space-y-1">
          {navigation.map((item) => {
            const isActive = location === item.href;
            return (
              <Link 
                key={item.name} 
                href={item.href}
                className={`
                  flex items-center gap-3 rounded-lg px-3 py-2.5 transition-all 
                  ${isActive 
                    ? "bg-sidebar-accent text-sidebar-accent-foreground shadow-sm" 
                    : "text-muted-foreground hover:text-sidebar-foreground hover:bg-sidebar-accent/50"
                  }
                `}
              >
                <item.icon className="h-4 w-4" />
                {item.name}
              </Link>
            );
          })}
        </nav>
        
        <Separator className="my-4 bg-sidebar-border mx-4 w-auto opacity-50" />
        
        <div className="px-4 py-2">
          <h3 className="mb-2 px-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Watched Counties
          </h3>
          <div className="space-y-1">
            <Button variant="ghost" size="sm" className="w-full justify-start pl-2 text-muted-foreground font-normal h-8 hover:text-sidebar-foreground hover:bg-sidebar-accent/50">
              <span className="mr-2 h-2 w-2 rounded-full bg-green-500" />
              Maricopa, AZ
            </Button>
            <Button variant="ghost" size="sm" className="w-full justify-start pl-2 text-muted-foreground font-normal h-8 hover:text-sidebar-foreground hover:bg-sidebar-accent/50">
              <span className="mr-2 h-2 w-2 rounded-full bg-yellow-500" />
              Harris, TX
            </Button>
            <Button variant="ghost" size="sm" className="w-full justify-start pl-2 text-muted-foreground font-normal h-8 hover:text-sidebar-foreground hover:bg-sidebar-accent/50">
              <span className="mr-2 h-2 w-2 rounded-full bg-blue-500" />
              Miami-Dade, FL
            </Button>
          </div>
        </div>
      </div>
      
      <div className="mt-auto border-t border-sidebar-border p-4">
        <div className="flex items-center gap-3">
          <Avatar className="h-9 w-9 border border-sidebar-border">
            <AvatarImage src="https://github.com/shadcn.png" />
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="text-sm font-medium">John Doe</span>
            <span className="text-xs text-muted-foreground">Pro Plan</span>
          </div>
          <Button variant="ghost" size="icon" className="ml-auto h-8 w-8 text-muted-foreground">
            <Settings className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen w-full bg-muted/40">
      {/* Mobile Sidebar */}
      <Sheet open={isMobileOpen} onOpenChange={setIsMobileOpen}>
        <SheetContent side="left" className="p-0 w-[280px] border-r-sidebar-border bg-sidebar">
          <SidebarContent />
        </SheetContent>
      </Sheet>

      {/* Desktop Sidebar */}
      <div className="hidden border-r border-sidebar-border bg-sidebar md:block md:fixed md:inset-y-0 md:w-[260px]">
        <SidebarContent />
      </div>

      {/* Main Content */}
      <div className="flex flex-col md:pl-[260px]">
        {/* Header */}
        <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 lg:h-[60px] lg:px-6 shadow-sm">
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="shrink-0 md:hidden"
              onClick={() => setIsMobileOpen(true)}
            >
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle navigation menu</span>
            </Button>
          </SheetTrigger>
          
          <div className="w-full flex-1">
            <form>
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search cases, owners, or addresses..."
                  className="w-full appearance-none bg-muted/50 pl-8 shadow-none md:w-2/3 lg:w-1/3 focus:bg-background transition-colors"
                />
              </div>
            </form>
          </div>
          
          <Button variant="outline" size="icon" className="rounded-full h-8 w-8">
            <Bell className="h-4 w-4" />
            <span className="sr-only">Notifications</span>
          </Button>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 lg:p-6 lg:gap-6">
          {children}
        </main>
      </div>
    </div>
  );
}
