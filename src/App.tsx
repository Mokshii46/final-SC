import { useState, useEffect } from "react";
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarProvider, SidebarTrigger } from "./components/ui/sidebar";
import { Button } from "./components/ui/button";
import { Avatar, AvatarFallback } from "./components/ui/avatar";
import { Badge } from "./components/ui/badge";
import { Toaster } from "./components/ui/sonner";
import { 
  LayoutDashboard, 
  Users, 
  Calendar, 
  Settings, 
  DollarSign,
  MessageSquare,
  BarChart3,
  Building,
  LogOut,
  Menu
} from "lucide-react";
import { Dashboard } from "./components/Dashboard";
import { Members, Member } from "./components/Members";
import { Events, Event } from "./components/Events";
import { Finance } from "./components/Finance";
import { Communications } from "./components/Communications";
import { Reports } from "./components/Reports";
import { Facilities } from "./components/Facilities";
import { Settings as SettingsComponent } from "./components/Settings";
import { Login, AdminUser } from "./components/Login";
import { UserPortal } from "./components/UserPortal";
import { getMembers, getEvents, getMessages, getRegistrations, createMember, createEvent, createMessage, createRegistration } from "./utils/database";
import { toast } from "sonner@2.0.3";

// Shared types
export interface Message {
  id: number;
  from: string;
  subject: string;
  date: string;
  read: boolean;
  preview: string;
  content: string;
  recipients: string[];
}

export interface EventRegistration {
  userId: string;
  eventId: number;
  registeredAt: string;
}

// Default initial data
const DEFAULT_MEMBERS: Member[] = [
  {
    id: 1,
    name: "Alice Johnson",
    email: "alice.member@grandview.club",
    phone: "+1 (555) 123-4567",
    memberType: "Premium",
    joinDate: "2023-01-15",
    status: "active",
    eventsAttended: 28,
  },
  {
    id: 2,
    name: "Robert Taylor",
    email: "robert.member@grandview.club",
    phone: "+1 (555) 234-5678",
    memberType: "Standard",
    joinDate: "2023-03-22",
    status: "active",
    eventsAttended: 15,
  },
  {
    id: 3,
    name: "Carol Davis",
    email: "carol@example.com",
    phone: "+1 (555) 345-6789",
    memberType: "Premium",
    joinDate: "2022-11-08",
    status: "inactive",
    eventsAttended: 42,
  },
  {
    id: 4,
    name: "David Wilson",
    email: "david@example.com",
    phone: "+1 (555) 456-7890",
    memberType: "Standard",
    joinDate: "2024-02-14",
    status: "active",
    eventsAttended: 8,
  },
  {
    id: 5,
    name: "Emily Brown",
    email: "emily@example.com",
    phone: "+1 (555) 567-8901",
    memberType: "Premium",
    joinDate: "2023-08-30",
    status: "active",
    eventsAttended: 22,
  },
];

const DEFAULT_EVENTS: Event[] = [
  {
    id: 1,
    title: "Annual Gala Dinner",
    description: "A formal evening celebrating our club's achievements and future goals.",
    date: "2024-11-15",
    time: "19:00",
    duration: "4 hours",
    location: "Grand Ballroom, Downtown Hotel",
    maxAttendees: 150,
    currentAttendees: 120,
    status: "confirmed",
    category: "formal",
    price: 85,
    isPast: false,
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=600",
  },
  {
    id: 2,
    title: "Chess Tournament",
    description: "Monthly chess competition for all skill levels with prizes for winners.",
    date: "2024-11-08",
    time: "14:00",
    duration: "3 hours",
    location: "Recreation Room",
    maxAttendees: 40,
    currentAttendees: 32,
    status: "confirmed",
    category: "competition",
    price: 15,
    isPast: false,
    image: "https://images.unsplash.com/photo-1528819622765-d6bcf132f793?w=600",
  },
  {
    id: 3,
    title: "Wine Tasting Evening",
    description: "Explore fine wines from around the world with our sommelier guide.",
    date: "2024-11-22",
    time: "18:30",
    duration: "2.5 hours",
    location: "Wine Cellar",
    maxAttendees: 50,
    currentAttendees: 45,
    status: "planning",
    category: "social",
    price: 65,
    isPast: false,
    image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=600",
  },
  {
    id: 4,
    title: "Holiday Charity Drive",
    description: "Annual charity event to support local families during the holiday season.",
    date: "2024-12-10",
    time: "10:00",
    duration: "6 hours",
    location: "Main Hall",
    maxAttendees: 100,
    currentAttendees: 75,
    status: "planning",
    category: "charity",
    price: 0,
    isPast: false,
    image: "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=600",
  },
  {
    id: 5,
    title: "Book Club Discussion",
    description: "Monthly discussion of 'The Seven Husbands of Evelyn Hugo'",
    date: "2024-10-25",
    time: "19:00",
    duration: "2 hours",
    location: "Library",
    maxAttendees: 30,
    currentAttendees: 25,
    status: "completed",
    category: "educational",
    price: 0,
    isPast: true,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600",
  },
  {
    id: 6,
    title: "Cooking Class: Italian Cuisine",
    description: "Learn to make authentic Italian pasta and sauces",
    date: "2024-10-18",
    time: "16:00",
    duration: "3 hours",
    location: "Kitchen",
    maxAttendees: 20,
    currentAttendees: 20,
    status: "completed",
    category: "educational",
    price: 45,
    isPast: true,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=600",
  },
  {
    id: 7,
    title: "Outdoor Hiking Trip",
    description: "Scenic hike through Pine Mountain Trail",
    date: "2024-10-12",
    time: "08:00",
    duration: "5 hours",
    location: "Pine Mountain",
    maxAttendees: 40,
    currentAttendees: 35,
    status: "completed",
    category: "outdoor",
    price: 0,
    isPast: true,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=600",
  },
];

const DEFAULT_MESSAGES: Message[] = [
  {
    id: 1,
    from: "Club Admin",
    subject: "Welcome to the Club!",
    date: "2024-11-01",
    read: true,
    preview: "We're excited to have you as a member...",
    content: "Welcome to our amazing club! We're thrilled to have you join our community.",
    recipients: ["all"],
  },
  {
    id: 2,
    from: "Events Team",
    subject: "Chess Tournament Reminder",
    date: "2024-11-05",
    read: false,
    preview: "Don't forget about the upcoming chess tournament...",
    content: "This is a reminder about the chess tournament happening on November 8th.",
    recipients: ["all"],
  },
  {
    id: 3,
    from: "Club Newsletter",
    subject: "November Events Highlight",
    date: "2024-11-02",
    read: true,
    preview: "Check out what's happening this month...",
    content: "Here are all the exciting events happening this month at the club!",
    recipients: ["all"],
  },
];

const DEFAULT_REGISTRATIONS: EventRegistration[] = [
  { userId: "6", eventId: 2, registeredAt: "2024-11-01" },
];

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [currentUser, setCurrentUser] = useState<AdminUser | null>(null);
  const [loading, setLoading] = useState(true);
  
  // Global state for data
  const [members, setMembers] = useState<Member[]>([]);
  const [events, setEvents] = useState<Event[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [eventRegistrations, setEventRegistrations] = useState<EventRegistration[]>([]);

  // Load all data from database on mount
  useEffect(() => {
    loadAllData();
  }, []);

  const loadAllData = async () => {
    try {
      setLoading(true);
      
      // Load members
      const membersData = await getMembers();
      if (!membersData || membersData.length === 0) {
        // Seed with default data if database is empty
        for (const member of DEFAULT_MEMBERS) {
          await createMember(member);
        }
        const newMembersData = await getMembers();
        setMembers(newMembersData || []);
      } else {
        setMembers(membersData);
      }

      // Load events
      const eventsData = await getEvents();
      if (!eventsData || eventsData.length === 0) {
        for (const event of DEFAULT_EVENTS) {
          await createEvent(event);
        }
        const newEventsData = await getEvents();
        setEvents(newEventsData || []);
      } else {
        setEvents(eventsData);
      }

      // Load messages
      const messagesData = await getMessages();
      if (!messagesData || messagesData.length === 0) {
        for (const message of DEFAULT_MESSAGES) {
          await createMessage(message);
        }
        const newMessagesData = await getMessages();
        setMessages(newMessagesData || []);
      } else {
        setMessages(messagesData);
      }

      // Load registrations
      const registrationsData = await getRegistrations();
      if (!registrationsData || registrationsData.length === 0) {
        for (const reg of DEFAULT_REGISTRATIONS) {
          await createRegistration(reg);
        }
        const newRegistrationsData = await getRegistrations();
        setEventRegistrations(newRegistrationsData || []);
      } else {
        setEventRegistrations(registrationsData);
      }
      
    } catch (error) {
      console.error("Error loading data from database:", error);
      toast.error("Failed to load data from database. Using default data.");
      setMembers(DEFAULT_MEMBERS);
      setEvents(DEFAULT_EVENTS);
      setMessages(DEFAULT_MESSAGES);
      setEventRegistrations(DEFAULT_REGISTRATIONS);
    } finally {
      setLoading(false);
    }
  };

  // If not authenticated, show login page
  if (!currentUser) {
    return <Login onLogin={setCurrentUser} />;
  }

  // If user is a regular member (not admin), show User Portal
  if (currentUser.userType === "user") {
    return (
      <UserPortal 
        user={currentUser} 
        onLogout={() => setCurrentUser(null)}
        events={events}
        setEvents={setEvents}
        messages={messages}
        setMessages={setMessages}
        eventRegistrations={eventRegistrations}
        setEventRegistrations={setEventRegistrations}
      />
    );
  }

  // All available navigation items with permissions and colors
  const allNavigationItems = [
    {
      id: "dashboard",
      label: "Dashboard", 
      icon: LayoutDashboard,
      component: Dashboard,
      permission: "dashboard",
      color: "bg-indigo-500",
      lightColor: "bg-indigo-50 text-indigo-600",
      hoverColor: "hover:bg-indigo-50"
    },
    {
      id: "members",
      label: "Members",
      icon: Users,
      component: Members,
      permission: "members",
      color: "bg-emerald-500",
      lightColor: "bg-emerald-50 text-emerald-600",
      hoverColor: "hover:bg-emerald-50"
    },
    {
      id: "events", 
      label: "Events",
      icon: Calendar,
      component: Events,
      permission: "events",
      color: "bg-violet-500",
      lightColor: "bg-violet-50 text-violet-600",
      hoverColor: "hover:bg-violet-50"
    },
    {
      id: "finance",
      label: "Finance",
      icon: DollarSign,
      component: Finance,
      permission: "finance",
      color: "bg-amber-500",
      lightColor: "bg-amber-50 text-amber-600",
      hoverColor: "hover:bg-amber-50"
    },
    {
      id: "communications",
      label: "Communications",
      icon: MessageSquare,
      component: Communications,
      permission: "communications",
      color: "bg-cyan-500",
      lightColor: "bg-cyan-50 text-cyan-600",
      hoverColor: "hover:bg-cyan-50"
    },
    {
      id: "reports",
      label: "Reports",
      icon: BarChart3,
      component: Reports,
      permission: "reports",
      color: "bg-purple-500",
      lightColor: "bg-purple-50 text-purple-600",
      hoverColor: "hover:bg-purple-50"
    },
    {
      id: "facilities",
      label: "Facilities",
      icon: Building,
      component: Facilities,
      permission: "facilities",
      color: "bg-rose-500",
      lightColor: "bg-rose-50 text-rose-600",
      hoverColor: "hover:bg-rose-50"
    },
    {
      id: "settings",
      label: "Settings",
      icon: Settings,
      component: SettingsComponent,
      permission: "settings",
      color: "bg-slate-500",
      lightColor: "bg-slate-50 text-slate-600",
      hoverColor: "hover:bg-slate-50"
    }
  ];

  // Filter navigation items based on user permissions
  const navigationItems = allNavigationItems.filter(item => {
    // Super administrators have access to all modules
    if (currentUser.permissions.includes("all")) {
      return true;
    }
    // Dashboard is always accessible
    if (item.id === "dashboard") {
      return true;
    }
    // Check if user has permission for this specific module
    return currentUser.permissions.includes(item.permission);
  });

  // Reset to dashboard if current tab is not accessible
  if (!navigationItems.some(item => item.id === activeTab)) {
    setActiveTab("dashboard");
  }

  const handleLogout = () => {
    setCurrentUser(null);
    setActiveTab("dashboard");
  };

  // Component props with data and handlers
  const componentProps = {
    members,
    setMembers,
    events,
    setEvents,
    setActiveTab,
    messages,
    setMessages,
  };

  const renderActiveComponent = () => {
    switch (activeTab) {
      case "dashboard":
        return <Dashboard {...componentProps} />;
      case "members":
        return <Members {...componentProps} />;
      case "events":
        return <Events {...componentProps} />;
      case "finance":
        return <Finance />;
      case "communications":
        return <Communications {...componentProps} />;
      case "reports":
        return <Reports />;
      case "facilities":
        return <Facilities />;
      case "settings":
        return <SettingsComponent />;
      default:
        return <Dashboard {...componentProps} />;
    }
  };

  return (
    <SidebarProvider>
      <Toaster />
      <div className="flex min-h-screen w-full">
        <Sidebar className="border-r">
          <SidebarHeader className="p-6">
            <div className="flex items-start gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg flex-shrink-0">
                <span className="text-white font-bold text-sm">
                  {currentUser.clubName.split(' ').map(word => word[0]).join('').slice(0, 2)}
                </span>
              </div>
              <div className="flex-1 min-w-0 space-y-1">
                <h2 className="font-semibold truncate leading-tight">{currentUser.clubName}</h2>
                <p className="text-xs text-muted-foreground leading-tight">Management System</p>
                <div className="flex items-center">
                  <Badge className="text-xs px-3 py-1 bg-gradient-to-r from-indigo-500 to-purple-600 text-white border-0 font-medium">
                    {currentUser.role}
                  </Badge>
                </div>
              </div>
            </div>
          </SidebarHeader>

          <SidebarContent className="px-4">
            <nav className="space-y-2">
              {navigationItems.map((item) => {
                const Icon = item.icon;
                const hasFullAccess = currentUser.permissions.includes("all");
                const isActive = activeTab === item.id;
                
                return (
                  <Button
                    key={item.id}
                    variant="ghost"
                    className={`w-full justify-start group transition-all duration-200 ${
                      isActive 
                        ? `${item.lightColor} shadow-sm border border-current/20` 
                        : `${item.hoverColor} hover:shadow-sm`
                    }`}
                    onClick={() => setActiveTab(item.id)}
                  >
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center mr-3 ${
                      isActive ? item.color : `${item.color} opacity-70 group-hover:opacity-100`
                    } transition-opacity`}>
                      <Icon className="h-4 w-4 text-white" />
                    </div>
                    <span className="flex-1 text-left">{item.label}</span>
                    {!hasFullAccess && item.id !== "dashboard" && (
                      <Badge variant="outline" className="text-xs ml-2 border-orange-300 text-orange-600 bg-orange-50">
                        Limited
                      </Badge>
                    )}
                  </Button>
                );
              })}
              
              {!currentUser.permissions.includes("all") && (
                <div className="pt-4 px-2">
                  <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-lg p-3">
                    <p className="text-xs text-amber-700">
                      Access limited to {currentUser.permissions.length} module{currentUser.permissions.length !== 1 ? 's' : ''}
                    </p>
                  </div>
                </div>
              )}
            </nav>
          </SidebarContent>

          <SidebarFooter className="p-4">
            <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-slate-50 to-gray-50 rounded-lg border">
              <Avatar className="ring-2 ring-indigo-200">
                <AvatarFallback className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white">
                  {currentUser.avatar}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{currentUser.name}</p>
                <p className="text-xs text-muted-foreground truncate">{currentUser.role}</p>
              </div>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={handleLogout} 
                title="Sign Out"
                className="hover:bg-red-50 hover:text-red-600 transition-colors"
              >
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          </SidebarFooter>
        </Sidebar>

        <div className="flex-1 flex flex-col">
          <header className="border-b bg-gradient-to-r from-white via-slate-50 to-white backdrop-blur supports-[backdrop-filter]:bg-white/80">
            <div className="flex h-14 items-center px-6">
              <SidebarTrigger className="md:hidden hover:bg-indigo-50 hover:text-indigo-600 transition-colors">
                <Menu className="h-4 w-4" />
              </SidebarTrigger>
              <div className="ml-auto flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-xs text-muted-foreground">System Online</span>
              </div>
            </div>
          </header>

          <main className="flex-1 overflow-auto bg-gradient-to-br from-slate-50 via-white to-indigo-50/30">
            <div className="container mx-auto p-6 max-w-7xl">
              {renderActiveComponent()}
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
