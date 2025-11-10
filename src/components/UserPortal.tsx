import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Separator } from "./ui/separator";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { 
  Calendar, 
  Mail, 
  User, 
  CreditCard, 
  Clock, 
  MapPin, 
  CheckCircle,
  LogOut,
  Star,
  Trophy,
  TrendingUp,
  Edit
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { toast } from "sonner@2.0.3";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";
import { Event } from "./Events";
import { Message, EventRegistration } from "../App";

interface UserPortalProps {
  user: any;
  onLogout: () => void;
  events: Event[];
  setEvents: React.Dispatch<React.SetStateAction<Event[]>>;
  messages: Message[];
  setMessages: React.Dispatch<React.SetStateAction<Message[]>>;
  eventRegistrations: EventRegistration[];
  setEventRegistrations: React.Dispatch<React.SetStateAction<EventRegistration[]>>;
}

export function UserPortal({ 
  user, 
  onLogout, 
  events, 
  setEvents,
  messages,
  setMessages,
  eventRegistrations,
  setEventRegistrations 
}: UserPortalProps) {
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [isEventDialogOpen, setIsEventDialogOpen] = useState(false);
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);
  const [profileData, setProfileData] = useState({
    name: user.name,
    email: user.email,
    phone: "+1 (555) 123-4567",
  });

  // Filter events that are not in the past
  const upcomingEvents = events.filter(e => !e.isPast);

  // Get user's registered events
  const myRegisteredEventIds = eventRegistrations
    .filter(reg => reg.userId === user.id)
    .map(reg => reg.eventId);

  const myEvents = events.filter(e => myRegisteredEventIds.includes(e.id) && !e.isPast);

  // Calculate membership stats
  const membershipInfo = {
    type: user.role.split(' ')[0], // "Premium" or "Standard"
    since: "January 2023",
    status: "Active",
    nextBilling: "December 1, 2024",
    amount: user.role.includes("Premium") ? "$100/month" : "$50/month",
    eventsAttended: myEvents.length,
    pointsEarned: myEvents.length * 15 + 100,
  };

  const achievements = [
    { title: "Active Member", description: "Attended 25+ events", icon: Trophy, color: "text-yellow-600" },
    { title: "Social Butterfly", description: "Networked with 50+ members", icon: TrendingUp, color: "text-blue-600" },
    { title: "Event Regular", description: "10 consecutive months", icon: Star, color: "text-purple-600" },
  ];

  const handleRegisterEvent = (event: Event) => {
    // Check if already registered
    if (myRegisteredEventIds.includes(event.id)) {
      toast.error("You are already registered for this event");
      return;
    }

    // Check if event is full
    if (event.currentAttendees >= event.maxAttendees) {
      toast.error("This event is fully booked");
      return;
    }

    // Add registration
    const newRegistration: EventRegistration = {
      userId: user.id,
      eventId: event.id,
      registeredAt: new Date().toISOString(),
    };

    setEventRegistrations([...eventRegistrations, newRegistration]);

    // Update event attendees count
    setEvents(events.map(e => 
      e.id === event.id 
        ? { ...e, currentAttendees: e.currentAttendees + 1 }
        : e
    ));

    toast.success(`Successfully registered for ${event.title}!`);
    setIsEventDialogOpen(false);
  };

  const handleCancelRegistration = (event: Event) => {
    // Remove registration
    setEventRegistrations(eventRegistrations.filter(
      reg => !(reg.userId === user.id && reg.eventId === event.id)
    ));

    // Update event attendees count
    setEvents(events.map(e => 
      e.id === event.id 
        ? { ...e, currentAttendees: Math.max(0, e.currentAttendees - 1) }
        : e
    ));

    toast.success(`Registration cancelled for ${event.title}`);
  };

  const handleMarkMessageAsRead = (messageId: number) => {
    setMessages(messages.map(m => 
      m.id === messageId ? { ...m, read: true } : m
    ));
  };

  const handleSaveProfile = () => {
    toast.success("Profile updated successfully!");
    setIsEditProfileOpen(false);
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "formal": return "bg-purple-100 text-purple-800";
      case "competition": return "bg-blue-100 text-blue-800";
      case "social": return "bg-green-100 text-green-800";
      case "charity": return "bg-pink-100 text-pink-800";
      case "educational": return "bg-orange-100 text-orange-800";
      case "outdoor": return "bg-teal-100 text-teal-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const unreadCount = messages.filter(m => !m.read).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50/30">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold">
                  {user.clubName.split(' ').map((word: string) => word[0]).join('').slice(0, 2)}
                </span>
              </div>
              <div>
                <h1 className="text-xl font-semibold">{user.clubName}</h1>
                <p className="text-sm text-muted-foreground">Member Portal</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3 px-4 py-2 bg-gradient-to-r from-slate-50 to-gray-50 rounded-lg border">
                <Avatar className="ring-2 ring-indigo-200">
                  <AvatarFallback className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white">
                    {user.avatar}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-medium">{user.name}</p>
                  <Badge className="text-xs bg-gradient-to-r from-indigo-500 to-purple-600 text-white border-0">
                    {membershipInfo.type}
                  </Badge>
                </div>
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={onLogout}
                className="hover:bg-red-50 hover:text-red-600"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8">
        {/* Welcome Banner */}
        <Card className="mb-8 overflow-hidden border-0 shadow-lg">
          <div className="relative h-48 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
            <div className="absolute inset-0 bg-black/20" />
            <div className="absolute inset-0 flex flex-col justify-center px-8 text-white">
              <h2 className="text-3xl font-bold text-white mb-2">Welcome back, {user.name.split(' ')[0]}! 👋</h2>
              <p className="text-lg text-white/90">Explore upcoming events and stay connected with the community</p>
            </div>
          </div>
        </Card>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm text-blue-900">Events Attended</CardTitle>
              <Calendar className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-900">{membershipInfo.eventsAttended}</div>
              <p className="text-xs text-blue-600">Registered events</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm text-purple-900">Points Earned</CardTitle>
              <Trophy className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-900">{membershipInfo.pointsEarned}</div>
              <p className="text-xs text-purple-600">Reward points</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm text-green-900">Upcoming Events</CardTitle>
              <Clock className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-900">{myEvents.length}</div>
              <p className="text-xs text-green-600">Registered</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm text-orange-900">Unread Messages</CardTitle>
              <Mail className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-900">{unreadCount}</div>
              <p className="text-xs text-orange-600">New notifications</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="events" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="events">Browse Events</TabsTrigger>
            <TabsTrigger value="my-events">My Events ({myEvents.length})</TabsTrigger>
            <TabsTrigger value="messages">
              Messages
              {unreadCount > 0 && (
                <Badge className="ml-2 bg-red-500 text-white text-xs">{unreadCount}</Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="profile">My Profile</TabsTrigger>
          </TabsList>

          <TabsContent value="events" className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold mb-2">Upcoming Events</h2>
              <p className="text-muted-foreground mb-6">Discover and register for exciting club events</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {upcomingEvents.map((event) => {
                const isRegistered = myRegisteredEventIds.includes(event.id);
                const spotsLeft = event.maxAttendees - event.currentAttendees;

                return (
                  <Card key={event.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="relative h-48 bg-gray-200">
                      <ImageWithFallback
                        src={event.image || "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600"}
                        alt={event.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-3 right-3">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(event.category)}`}>
                          {event.category}
                        </span>
                      </div>
                    </div>
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle>{event.title}</CardTitle>
                          <CardDescription className="flex items-center gap-4 mt-2">
                            <span className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {event.date}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {event.time}
                            </span>
                          </CardDescription>
                        </div>
                        {isRegistered && (
                          <Badge className="bg-green-100 text-green-800 border-green-200">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Registered
                          </Badge>
                        )}
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <p className="text-sm text-muted-foreground line-clamp-2">{event.description}</p>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <MapPin className="h-4 w-4" />
                          <span>{event.location}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <div>
                            <p className="text-sm text-muted-foreground">Price</p>
                            <p className="font-bold">{event.price === 0 ? "Free" : `$${event.price}`}</p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">Spots Left</p>
                            <p className="font-bold">{spotsLeft}</p>
                          </div>
                        </div>
                        {isRegistered ? (
                          <Button 
                            variant="outline" 
                            className="w-full"
                            onClick={() => handleCancelRegistration(event)}
                          >
                            Cancel Registration
                          </Button>
                        ) : (
                          <Button 
                            className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white"
                            onClick={() => {
                              setSelectedEvent(event);
                              setIsEventDialogOpen(true);
                            }}
                            disabled={spotsLeft === 0}
                          >
                            {spotsLeft === 0 ? "Event Full" : "Register Now"}
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          <TabsContent value="my-events" className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold mb-2">My Registered Events</h2>
              <p className="text-muted-foreground mb-6">View and manage your event registrations</p>
            </div>

            {myEvents.length === 0 ? (
              <Card className="p-12 text-center">
                <Calendar className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-xl font-semibold mb-2">No Events Yet</h3>
                <p className="text-muted-foreground mb-4">Start exploring and register for exciting events!</p>
                <Button>Browse Events</Button>
              </Card>
            ) : (
              <div className="space-y-4">
                {myEvents.map((event) => (
                  <Card key={event.id}>
                    <CardContent className="flex items-center justify-between p-6">
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-lg overflow-hidden">
                          <ImageWithFallback
                            src={event.image || "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600"}
                            alt={event.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <h4 className="font-semibold">{event.title}</h4>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                            <span className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {event.date}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {event.time}
                            </span>
                            <span className="flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              {event.location}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className="bg-green-100 text-green-800">Confirmed</Badge>
                        <Button variant="outline" size="sm" onClick={() => handleCancelRegistration(event)}>
                          Cancel
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="messages" className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold mb-2">Messages</h2>
              <p className="text-muted-foreground mb-6">Stay updated with club communications</p>
            </div>

            <div className="space-y-2">
              {messages.length === 0 ? (
                <Card className="p-12 text-center">
                  <Mail className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-xl font-semibold mb-2">No Messages Yet</h3>
                  <p className="text-muted-foreground">You'll see club communications here</p>
                </Card>
              ) : (
                messages.map((message) => (
                  <Card 
                    key={message.id} 
                    className={`hover:shadow-md transition-shadow cursor-pointer ${!message.read ? 'border-indigo-200 bg-indigo-50/30' : ''}`}
                    onClick={() => handleMarkMessageAsRead(message.id)}
                  >
                    <CardContent className="flex items-center justify-between p-4">
                      <div className="flex items-center gap-4">
                        <Avatar>
                          <AvatarFallback className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white">
                            {message.from.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <h4 className="font-semibold">{message.subject}</h4>
                            {!message.read && (
                              <Badge className="bg-indigo-600 text-white text-xs">New</Badge>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground">{message.from}</p>
                          <p className="text-sm text-muted-foreground mt-1">{message.preview}</p>
                        </div>
                      </div>
                      <div className="text-sm text-muted-foreground">{message.date}</div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </TabsContent>

          <TabsContent value="profile" className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold mb-2">My Profile</h2>
              <p className="text-muted-foreground mb-6">Manage your membership and account details</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                <Card>
                  <CardHeader>
                    <div className="flex justify-between items-center">
                      <CardTitle>Personal Information</CardTitle>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => setIsEditProfileOpen(true)}
                      >
                        <Edit className="h-4 w-4 mr-2" />
                        Edit
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center gap-4">
                      <Avatar className="w-20 h-20 ring-4 ring-indigo-100">
                        <AvatarFallback className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white text-2xl">
                          {user.avatar}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="text-xl font-semibold">{profileData.name}</h3>
                        <p className="text-muted-foreground">{profileData.email}</p>
                        <Badge className="mt-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white">
                          {membershipInfo.type} Member
                        </Badge>
                      </div>
                    </div>

                    <Separator />

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Member Since</p>
                        <p className="font-medium">{membershipInfo.since}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Status</p>
                        <Badge className="bg-green-100 text-green-800">{membershipInfo.status}</Badge>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Events Registered</p>
                        <p className="font-medium">{membershipInfo.eventsAttended}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Points</p>
                        <p className="font-medium">{membershipInfo.pointsEarned}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <CreditCard className="h-5 w-5" />
                      Membership Details
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg border border-indigo-200">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h4 className="font-semibold">{membershipInfo.type} Membership</h4>
                          <p className="text-sm text-muted-foreground">All club benefits included</p>
                        </div>
                        <Badge className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white">
                          Active
                        </Badge>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">Next Billing</p>
                          <p className="font-medium">{membershipInfo.nextBilling}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Amount</p>
                          <p className="font-medium">{membershipInfo.amount}</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button 
                        variant="outline" 
                        className="flex-1"
                        onClick={() => toast.success("Billing management coming soon!")}
                      >
                        Manage Billing
                      </Button>
                      <Button 
                        variant="outline" 
                        className="flex-1"
                        onClick={() => toast.success("Upgrade options coming soon!")}
                      >
                        Upgrade Plan
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Trophy className="h-5 w-5" />
                      Achievements
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {achievements.map((achievement, index) => {
                      const Icon = achievement.icon;
                      return (
                        <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                          <div className={`p-2 rounded-lg bg-white ${achievement.color}`}>
                            <Icon className="h-5 w-5" />
                          </div>
                          <div>
                            <h5 className="font-medium text-sm">{achievement.title}</h5>
                            <p className="text-xs text-muted-foreground">{achievement.description}</p>
                          </div>
                        </div>
                      );
                    })}
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </main>

      {/* Event Registration Dialog */}
      <Dialog open={isEventDialogOpen} onOpenChange={setIsEventDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Register for Event</DialogTitle>
            <DialogDescription>
              Confirm your registration for this event
            </DialogDescription>
          </DialogHeader>
          {selectedEvent && (
            <div className="space-y-4">
              <div className="relative h-48 rounded-lg overflow-hidden">
                <ImageWithFallback
                  src={selectedEvent.image || "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600"}
                  alt={selectedEvent.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">{selectedEvent.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{selectedEvent.description}</p>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>{selectedEvent.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>{selectedEvent.time}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span>{selectedEvent.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <CreditCard className="h-4 w-4" />
                    <span>{selectedEvent.price === 0 ? "Free" : `$${selectedEvent.price}`}</span>
                  </div>
                </div>
              </div>
              <div className="p-4 bg-muted rounded-lg">
                <p className="text-sm">
                  By registering for this event, you confirm your attendance and agree to the club's event policies.
                </p>
              </div>
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  className="flex-1"
                  onClick={() => setIsEventDialogOpen(false)}
                >
                  Cancel
                </Button>
                <Button 
                  className="flex-1 bg-gradient-to-r from-indigo-500 to-purple-600 text-white"
                  onClick={() => handleRegisterEvent(selectedEvent)}
                >
                  Confirm Registration
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Edit Profile Dialog */}
      <Dialog open={isEditProfileOpen} onOpenChange={setIsEditProfileOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Profile</DialogTitle>
            <DialogDescription>
              Update your personal information
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                value={profileData.name}
                onChange={(e) => setProfileData({...profileData, name: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={profileData.email}
                onChange={(e) => setProfileData({...profileData, email: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone</Label>
              <Input
                id="phone"
                value={profileData.phone}
                onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
              />
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="flex-1" onClick={() => setIsEditProfileOpen(false)}>
              Cancel
            </Button>
            <Button className="flex-1" onClick={handleSaveProfile}>
              Save Changes
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
