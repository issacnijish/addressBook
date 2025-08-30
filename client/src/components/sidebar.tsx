import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { NotebookTabs, Users, Star, Briefcase, Home, Users2, Trash2, Settings } from "lucide-react";

interface SidebarProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  categoryCounts: {
    all: number;
    personal: number;
    work: number;
    family: number;
    friend: number;
    favorites: number;
  };
}

export default function Sidebar({ selectedCategory, onCategoryChange, categoryCounts }: SidebarProps) {
  const menuItems = [
    { id: "all", label: "All Contacts", icon: Users, count: categoryCounts.all },
    { id: "favorites", label: "Favorites", icon: Star, count: categoryCounts.favorites },
    { id: "work", label: "Work", icon: Briefcase, count: categoryCounts.work },
    { id: "personal", label: "Personal", icon: Home, count: categoryCounts.personal },
    { id: "family", label: "Family", icon: Users2, count: categoryCounts.family },
    { id: "friend", label: "Friends", icon: Users2, count: categoryCounts.friend },
  ];

  return (
    <aside className="w-64 bg-card border-r border-border flex flex-col">
      <div className="p-6 border-b border-border">
        <h1 className="text-2xl font-bold text-primary flex items-center gap-2">
          <NotebookTabs className="h-6 w-6" />
          Address Book
        </h1>
      </div>
      
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = selectedCategory === item.id;
          
          return (
            <Button
              key={item.id}
              variant={isActive ? "default" : "ghost"}
              className="w-full justify-start"
              onClick={() => onCategoryChange(item.id)}
              data-testid={`nav-${item.id}`}
            >
              <Icon className="h-4 w-4 mr-3" />
              {item.label}
              <Badge 
                variant={isActive ? "secondary" : "outline"} 
                className="ml-auto"
              >
                {item.count}
              </Badge>
            </Button>
          );
        })}
        
        <hr className="my-4 border-border" />
        
        <Button variant="ghost" className="w-full justify-start" data-testid="nav-deleted">
          <Trash2 className="h-4 w-4 mr-3" />
          Recently Deleted
        </Button>
        
        <Button variant="ghost" className="w-full justify-start" data-testid="nav-settings">
          <Settings className="h-4 w-4 mr-3" />
          Settings
        </Button>
      </nav>
    </aside>
  );
}
