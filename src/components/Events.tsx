import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Calendar, Clock, MapPin, Users, Plus, Search, Filter, MoreHorizontal } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { toast } from "sonner@2.0.3";
import { createEvent, updateEvent, deleteEvent } from "../utils/database";

export interface Event {
  id: number;
  title: string;
  description: string;
  date: string;
  time: string;
  duration: string;
  location: string;
  maxAttendees: number;
  currentAttendees: number;
  status: "confirmed" | "planning" | "completed";
  category: "formal" | "social" | "educational" | "competition" | "charity" | "outdoor";
  price: number;
  isPast: boolean;
  rating?: number;
  image?: string;
}

interface EventsProps {
  events: Event[];
  setEvents: React.Dispatch<React.SetStateAction<Event[]>>;
}

export function Events({ events, setEvents }: EventsProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  
  // Form state
  const [newEventTitle, setNewEventTitle] = useState("");
  const [newEventDescription, setNewEventDescription] = useState("");
  const [newEventDate, setNewEventDate] = useState("");
  const [newEventTime, setNewEventTime] = useState("");
  const [newEventDuration, setNewEventDuration] = useState("");
  const [newEventLocation, setNewEventLocation] = useState("");
  const [newEventMaxAttendees, setNewEventMaxAttendees] = useState("");
  const [newEventPrice, setNewEventPrice] = useState("");
  const [newEventCategory, setNewEventCategory] = useState<Event["category"]>("social");

  const upcomingEvents = events.filter(e => !e.isPast);
  const pastEvents = events.filter(e => e.isPast);
  
  const totalEvents = events.length;
  const thisMonthEvents = events.filter(e => {
    const eventDate = new Date(e.date);
    const now = new Date();
    return eventDate.getMonth() === now.getMonth() && eventDate.getFullYear() === now.getFullYear() && !e.isPast;
  }).length;
  const totalParticipants = events.reduce((sum, e) => sum + e.currentAttendees, 0);
  const totalRevenue = events.reduce((sum, e) => sum + (e.price * e.currentAttendees), 0);

  const eventStats = [
    { label: "Total Events", value: totalEvents.toString(), color: "from-violet-500 to-purple-600" },
    { label: "This Month", value: thisMonthEvents.toString(), color: "from-emerald-500 to-cyan-600" },
    { label: "Participants", value: totalParticipants.toString(), color: "from-amber-500 to-orange-600" },
    { label: "Revenue", value: `$${(totalRevenue / 1000).toFixed(1)}K`, color: "from-rose-500 to-pink-600" }
  ];

  const handleCreateEvent = async () => {
    if (!newEventTitle || !newEventDate || !newEventTime || !newEventLocation || !newEventMaxAttendees) {
      toast.error("Please fill in all required fields");
      return;
    }

    try {
      const newEvent: Event = {
        id: Date.now(),
        title: newEventTitle,
        description: newEventDescription,
        date: newEventDate,
        time: newEventTime,
        duration: newEventDuration || "2 hours",
        location: newEventLocation,
        maxAttendees: parseInt(newEventMaxAttendees),
        currentAttendees: 0,
        status: "planning",
        category: newEventCategory,
        price: parseFloat(newEventPrice) || 0,
        isPast: false,
      };

      await createEvent(newEvent);
      setEvents([...events, newEvent]);
      toast.success(`Event "${newEventTitle}" has been created successfully!`);
      
      // Reset form
      setNewEventTitle("");
      setNewEventDescription("");
      setNewEventDate("");
      setNewEventTime("");
      setNewEventDuration("");
      setNewEventLocation("");
      setNewEventMaxAttendees("");
      setNewEventPrice("");
      setNewEventCategory("social");
      setIsDialogOpen(false);
    } catch (error) {
      console.error("Error creating event:", error);
      toast.error("Failed to create event");
    }
  };

  const handleCancelEvent = async (id: number, title: string) => {
    try {
      await deleteEvent(String(id));
      setEvents(events.filter(e => e.id !== id));
      toast.success(`Event "${title}" has been cancelled`);
    } catch (error) {
      console.error("Error cancelling event:", error);
      toast.error("Failed to cancel event");
    }
  };

  const handleConfirmEvent = async (id: number) => {
    try {
      await updateEvent(String(id), { status: "confirmed" });
      setEvents(events.map(e => 
        e.id === id ? { ...e, status: "confirmed" as const } : e
      ));
      toast.success("Event confirmed!");
    } catch (error) {
      console.error("Error confirming event:", error);
      toast.error("Failed to confirm event");
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "default";
      case "planning":
        return "secondary";
      case "completed":
        return "outline";
      default:
        return "secondary";
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "formal":
        return "bg-purple-100 text-purple-800";
      case "social":
        return "bg-blue-100 text-blue-800";
      case "educational":
        return "bg-green-100 text-green-800";
      case "competition":
        return "bg-orange-100 text-orange-800";
      case "charity":
        return "bg-red-100 text-red-800";
      case "outdoor":
        return "bg-teal-100 text-teal-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
            Events
          </h1>
          <p className="text-muted-foreground">
            Manage club events and activities
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-to-r from-violet-500 to-purple-600 hover:from-violet-600 hover:to-purple-700 text-white border-0">
              <Plus className="h-4 w-4 mr-2" />
              Create Event
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create New Event</DialogTitle>
              <DialogDescription>
                Fill in the details for your new club event.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="title" className="text-right">
                  Title *
                </Label>
                <Input
                  id="title"
                  placeholder="Event title"
                  className="col-span-3"
                  value={newEventTitle}
                  onChange={(e) => setNewEventTitle(e.target.value)}
                />
              </div>
              <div className="grid grid-cols-4 items-start gap-4">
                <Label htmlFor="description" className="text-right">
                  Description
                </Label>
                <Textarea
                  id="description"
                  placeholder="Event description"
                  className="col-span-3"
                  value={newEventDescription}
                  onChange={(e) => setNewEventDescription(e.target.value)}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="date" className="text-right">
                    Date *
                  </Label>
                  <Input
                    id="date"
                    type="date"
                    className="col-span-3"
                    value={newEventDate}
                    onChange={(e) => setNewEventDate(e.target.value)}
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="time" className="text-right">
                    Time *
                  </Label>
                  <Input
                    id="time"
                    type="time"
                    className="col-span-3"
                    value={newEventTime}
                    onChange={(e) => setNewEventTime(e.target.value)}
                  />
                </div>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="duration" className="text-right">
                  Duration
                </Label>
                <Input
                  id="duration"
                  placeholder="2 hours"
                  className="col-span-3"
                  value={newEventDuration}
                  onChange={(e) => setNewEventDuration(e.target.value)}
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="location" className="text-right">
                  Location *
                </Label>
                <Input
                  id="location"
                  placeholder="Event location"
                  className="col-span-3"
                  value={newEventLocation}
                  onChange={(e) => setNewEventLocation(e.target.value)}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="maxAttendees" className="text-right">
                    Max Attendees *
                  </Label>
                  <Input
                    id="maxAttendees"
                    type="number"
                    placeholder="50"
                    className="col-span-3"
                    value={newEventMaxAttendees}
                    onChange={(e) => setNewEventMaxAttendees(e.target.value)}
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="price" className="text-right">
                    Price
                  </Label>
                  <Input
                    id="price"
                    type="number"
                    placeholder="0"
                    className="col-span-3"
                    value={newEventPrice}
                    onChange={(e) => setNewEventPrice(e.target.value)}
                  />
                </div>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="category" className="text-right">
                  Category
                </Label>
                <Select value={newEventCategory} onValueChange={(v) => setNewEventCategory(v as Event["category"])}>
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="social">Social</SelectItem>
                    <SelectItem value="educational">Educational</SelectItem>
                    <SelectItem value="formal">Formal</SelectItem>
                    <SelectItem value="competition">Competition</SelectItem>
                    <SelectItem value="charity">Charity</SelectItem>
                    <SelectItem value="outdoor">Outdoor</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
              <Button onClick={handleCreateEvent}>Create Event</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {eventStats.map((stat, index) => (
          <Card key={stat.label} className="border-0 shadow-lg overflow-hidden">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg`}>
                  <span className="text-xl font-bold text-white">{stat.value}</span>
                </div>
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                    <div 
                      className={`h-2 rounded-full bg-gradient-to-r ${stat.color}`}
                      style={{ width: `${Math.random() * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Search */}
      <Card>
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search events..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Events Tabs */}
      <Tabs defaultValue="upcoming" className="space-y-4">
        <TabsList>
          <TabsTrigger value="upcoming">Upcoming Events</TabsTrigger>
          <TabsTrigger value="past">Past Events</TabsTrigger>
        </TabsList>

        <TabsContent value="upcoming" className="space-y-4">
          <div className="grid gap-4">
            {upcomingEvents.map((event) => (
              <Card key={event.id}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <CardTitle>{event.title}</CardTitle>
                        <Badge variant={getStatusColor(event.status)}>
                          {event.status}
                        </Badge>
                        <span className={`px-2 py-1 rounded-full text-xs ${getCategoryColor(event.category)}`}>
                          {event.category}
                        </span>
                      </div>
                      <CardDescription>{event.description}</CardDescription>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => toast.info("Edit functionality coming soon")}>Edit Event</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => toast.info("Viewing attendees...")}>View Attendees</DropdownMenuItem>
                        {event.status === "planning" && (
                          <DropdownMenuItem onClick={() => handleConfirmEvent(event.id)}>Confirm Event</DropdownMenuItem>
                        )}
                        <DropdownMenuItem onClick={() => toast.success("Reminder sent to all attendees!")}>Send Reminder</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive" onClick={() => handleCancelEvent(event.id, event.title)}>
                          Cancel Event
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">{event.time} ({event.duration})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">{event.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">
                        {event.currentAttendees}/{event.maxAttendees} attendees
                      </span>
                    </div>
                  </div>
                  <div className="mt-4 flex justify-between items-center">
                    <div className="text-sm">
                      Price: <span className="font-medium">${event.price}</span>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" onClick={() => toast.info(`Viewing details for ${event.title}`)}>
                        View Details
                      </Button>
                      <Button size="sm" onClick={() => toast.info(`Managing event: ${event.title}`)}>
                        Manage Event
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="past" className="space-y-4">
          <div className="grid gap-4">
            {pastEvents.map((event) => (
              <Card key={event.id}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <CardTitle>{event.title}</CardTitle>
                        <Badge variant="outline">completed</Badge>
                        <span className={`px-2 py-1 rounded-full text-xs ${getCategoryColor(event.category)}`}>
                          {event.category}
                        </span>
                      </div>
                      <CardDescription>{event.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">{event.attendees} attendees</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm">Rating: ⭐ {event.rating}/5</span>
                    </div>
                  </div>
                  <div className="mt-4 flex justify-end">
                    <Button variant="outline" size="sm" onClick={() => toast.info(`Viewing report for ${event.title}`)}>
                      View Report
                    </Button>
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