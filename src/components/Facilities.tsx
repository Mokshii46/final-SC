import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Textarea } from "./ui/textarea";
import { Building, MapPin, Users, Clock, Plus, Settings, Wrench, AlertTriangle, CheckCircle } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { toast } from "sonner@2.0.3";
import { getBookings, createBooking, getMaintenance, createMaintenance } from "../utils/database";

interface Booking {
  id: number;
  facility: string;
  event: string;
  organizer: string;
  date: string;
  startTime: string;
  endTime: string;
  status: string;
  attendees: number;
  revenue: number;
}

interface Maintenance {
  id: number;
  facility: string;
  task: string;
  priority: string;
  scheduledDate: string;
  estimatedCost: number;
  status: string;
  contractor: string;
}

export function Facilities() {
  const [isBookingDialogOpen, setIsBookingDialogOpen] = useState(false);
  const [isMaintenanceDialogOpen, setIsMaintenanceDialogOpen] = useState(false);

  // New booking form state
  const [newBooking, setNewBooking] = useState({
    facility: "",
    eventName: "",
    organizer: "",
    date: "",
    startTime: "",
    endTime: "",
    attendees: "",
  });

  // New maintenance form state
  const [newMaintenance, setNewMaintenance] = useState({
    facility: "",
    task: "",
    priority: "medium",
    scheduledDate: "",
    estimatedCost: "",
    contractor: "",
  });

  const facilities = [
    {
      id: 1,
      name: "Grand Ballroom",
      type: "Event Space",
      capacity: 150,
      area: "2,500 sq ft",
      status: "available",
      features: ["Audio/Visual", "Stage", "Bar", "Kitchen Access"],
      hourlyRate: 125,
      nextMaintenance: "2024-11-15",
      currentBooking: null,
    },
    {
      id: 2,
      name: "Wine Cellar",
      type: "Tasting Room",
      capacity: 50,
      area: "800 sq ft",
      status: "occupied",
      features: ["Climate Control", "Wine Storage", "Tasting Bar"],
      hourlyRate: 75,
      nextMaintenance: "2024-12-01",
      currentBooking: "Wine Tasting Evening - 6:30 PM",
    },
    {
      id: 3,
      name: "Recreation Room",
      type: "Activity Space",
      capacity: 40,
      area: "1,200 sq ft",
      status: "available",
      features: ["Pool Table", "Board Games", "Chess Sets", "TV"],
      hourlyRate: 50,
      nextMaintenance: "2024-11-10",
      currentBooking: null,
    },
    {
      id: 4,
      name: "Library",
      type: "Quiet Space",
      capacity: 25,
      area: "600 sq ft",
      status: "maintenance",
      features: ["Books", "Reading Chairs", "Study Tables", "WiFi"],
      hourlyRate: 30,
      nextMaintenance: "2024-11-05",
      currentBooking: null,
    },
    {
      id: 5,
      name: "Conference Room A",
      type: "Meeting Space",
      capacity: 12,
      area: "300 sq ft",
      status: "available",
      features: ["Projector", "Whiteboard", "Video Conferencing"],
      hourlyRate: 45,
      nextMaintenance: "2024-11-20",
      currentBooking: null,
    },
    {
      id: 6,
      name: "Outdoor Terrace",
      type: "Outdoor Space",
      capacity: 80,
      area: "1,800 sq ft",
      status: "available",
      features: ["Garden View", "Outdoor Furniture", "BBQ Area"],
      hourlyRate: 60,
      nextMaintenance: "2024-11-12",
      currentBooking: null,
    },
  ];

  const initialBookings: Booking[] = [
    {
      id: 1,
      facility: "Grand Ballroom",
      event: "Annual Gala Dinner",
      organizer: "Events Committee",
      date: "2024-11-15",
      startTime: "18:00",
      endTime: "23:00",
      status: "confirmed",
      attendees: 120,
      revenue: 625,
    },
    {
      id: 2,
      facility: "Wine Cellar",
      event: "Wine Tasting Evening",
      organizer: "Wine Club",
      date: "2024-11-22",
      startTime: "18:30",
      endTime: "21:00",
      status: "confirmed",
      attendees: 45,
      revenue: 187.50,
    },
    {
      id: 3,
      facility: "Recreation Room",
      event: "Chess Tournament",
      organizer: "Chess Club",
      date: "2024-11-08",
      startTime: "14:00",
      endTime: "17:00",
      status: "confirmed",
      attendees: 32,
      revenue: 150,
    },
    {
      id: 4,
      facility: "Conference Room A",
      event: "Board Meeting",
      organizer: "Club Administration",
      date: "2024-11-12",
      startTime: "19:00",
      endTime: "21:00",
      status: "pending",
      attendees: 8,
      revenue: 90,
    },
  ];

  const initialMaintenance: Maintenance[] = [
    {
      id: 1,
      facility: "Library",
      task: "Carpet Replacement",
      priority: "high",
      scheduledDate: "2024-11-05",
      estimatedCost: 2500,
      status: "in-progress",
      contractor: "FloorMaster Inc.",
    },
    {
      id: 2,
      facility: "Recreation Room",
      task: "Pool Table Maintenance",
      priority: "medium",
      scheduledDate: "2024-11-10",
      estimatedCost: 350,
      status: "scheduled",
      contractor: "GameRoom Services",
    },
    {
      id: 3,
      facility: "Outdoor Terrace",
      task: "Furniture Cleaning",
      priority: "low",
      scheduledDate: "2024-11-12",
      estimatedCost: 200,
      status: "planned",
      contractor: "CleanSpace Co.",
    },
    {
      id: 4,
      facility: "Grand Ballroom",
      task: "Audio System Upgrade",
      priority: "medium",
      scheduledDate: "2024-11-15",
      estimatedCost: 1200,
      status: "scheduled",
      contractor: "AV Solutions",
    },
  ];

  const [bookings, setBookings] = useState<Booking[]>([]);
  const [maintenanceSchedule, setMaintenanceSchedule] = useState<Maintenance[]>([]);

  // Load data from database on mount
  useEffect(() => {
    loadBookingsAndMaintenance();
  }, []);

  const loadBookingsAndMaintenance = async () => {
    try {
      // Load bookings
      const bookingsData = await getBookings();
      if (!bookingsData || bookingsData.length === 0) {
        for (const booking of initialBookings) {
          await createBooking(booking);
        }
        const newBookingsData = await getBookings();
        setBookings(newBookingsData || []);
      } else {
        setBookings(bookingsData);
      }

      // Load maintenance
      const maintenanceData = await getMaintenance();
      if (!maintenanceData || maintenanceData.length === 0) {
        for (const maintenance of initialMaintenance) {
          await createMaintenance(maintenance);
        }
        const newMaintenanceData = await getMaintenance();
        setMaintenanceSchedule(newMaintenanceData || []);
      } else {
        setMaintenanceSchedule(maintenanceData);
      }
    } catch (error) {
      console.error("Error loading facilities data:", error);
      toast.error("Failed to load facilities data");
      setBookings(initialBookings);
      setMaintenanceSchedule(initialMaintenance);
    }
  };

  const handleCreateBooking = () => {
    if (!newBooking.facility || !newBooking.eventName || !newBooking.date || !newBooking.startTime || !newBooking.endTime) {
      toast.error("Please fill in all required fields");
      return;
    }

    const selectedFacility = facilities.find(f => f.id.toString() === newBooking.facility);
    if (!selectedFacility) return;

    const startHour = parseInt(newBooking.startTime.split(":")[0]);
    const endHour = parseInt(newBooking.endTime.split(":")[0]);
    const hours = endHour - startHour;
    const revenue = hours * selectedFacility.hourlyRate;

    const booking: Booking = {
      id: bookings.length + 1,
      facility: selectedFacility.name,
      event: newBooking.eventName,
      organizer: newBooking.organizer || "Club Admin",
      date: newBooking.date,
      startTime: newBooking.startTime,
      endTime: newBooking.endTime,
      status: "confirmed",
      attendees: parseInt(newBooking.attendees) || 0,
      revenue: revenue,
    };

    setBookings([...bookings, booking]);
    toast.success(`Booking created successfully! Revenue: $${revenue}`);
    
    setNewBooking({
      facility: "",
      eventName: "",
      organizer: "",
      date: "",
      startTime: "",
      endTime: "",
      attendees: "",
    });
    setIsBookingDialogOpen(false);
  };

  const handleScheduleMaintenance = () => {
    if (!newMaintenance.facility || !newMaintenance.task || !newMaintenance.scheduledDate || !newMaintenance.contractor) {
      toast.error("Please fill in all required fields");
      return;
    }

    const maintenance: Maintenance = {
      id: maintenanceSchedule.length + 1,
      facility: facilities.find(f => f.id.toString() === newMaintenance.facility)?.name || "",
      task: newMaintenance.task,
      priority: newMaintenance.priority,
      scheduledDate: newMaintenance.scheduledDate,
      estimatedCost: parseFloat(newMaintenance.estimatedCost) || 0,
      status: "scheduled",
      contractor: newMaintenance.contractor,
    };

    setMaintenanceSchedule([...maintenanceSchedule, maintenance]);
    toast.success("Maintenance scheduled successfully!");
    
    setNewMaintenance({
      facility: "",
      task: "",
      priority: "medium",
      scheduledDate: "",
      estimatedCost: "",
      contractor: "",
    });
    setIsMaintenanceDialogOpen(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "available":
        return "default";
      case "occupied":
        return "destructive";
      case "maintenance":
        return "secondary";
      default:
        return "outline";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800";
      case "medium":
        return "bg-orange-100 text-orange-800";
      case "low":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getMaintenanceStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case "in-progress":
        return <Wrench className="h-4 w-4 text-orange-600" />;
      case "scheduled":
        return <Clock className="h-4 w-4 text-blue-600" />;
      default:
        return <AlertTriangle className="h-4 w-4 text-gray-600" />;
    }
  };

  const facilitiesInUse = facilities.filter(f => f.status === "occupied").length;
  const availableFacilities = facilities.filter(f => f.status === "available").length;
  const facilitiesInMaintenance = facilities.filter(f => f.status === "maintenance").length;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1>Facilities Management</h1>
          <p className="text-muted-foreground">
            Manage club facilities, bookings, and maintenance schedules
          </p>
        </div>
        <Dialog open={isBookingDialogOpen} onOpenChange={setIsBookingDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Booking
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create New Booking</DialogTitle>
              <DialogDescription>
                Reserve a facility for an event or meeting.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="facility" className="text-right">
                  Facility
                </Label>
                <Select value={newBooking.facility} onValueChange={(value) => setNewBooking({...newBooking, facility: value})}>
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Select facility" />
                  </SelectTrigger>
                  <SelectContent>
                    {facilities.filter(f => f.status === "available").map((facility) => (
                      <SelectItem key={facility.id} value={facility.id.toString()}>
                        {facility.name} - ${facility.hourlyRate}/hr
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="eventName" className="text-right">
                  Event Name
                </Label>
                <Input
                  id="eventName"
                  placeholder="Event or meeting name"
                  className="col-span-3"
                  value={newBooking.eventName}
                  onChange={(e) => setNewBooking({...newBooking, eventName: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="organizer" className="text-right">
                  Organizer
                </Label>
                <Input
                  id="organizer"
                  placeholder="Event organizer"
                  className="col-span-3"
                  value={newBooking.organizer}
                  onChange={(e) => setNewBooking({...newBooking, organizer: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="date" className="text-right">
                    Date
                  </Label>
                  <Input
                    id="date"
                    type="date"
                    className="col-span-3"
                    value={newBooking.date}
                    onChange={(e) => setNewBooking({...newBooking, date: e.target.value})}
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="attendees" className="text-right">
                    Attendees
                  </Label>
                  <Input
                    id="attendees"
                    type="number"
                    placeholder="Expected attendees"
                    className="col-span-3"
                    value={newBooking.attendees}
                    onChange={(e) => setNewBooking({...newBooking, attendees: e.target.value})}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="startTime" className="text-right">
                    Start Time
                  </Label>
                  <Input
                    id="startTime"
                    type="time"
                    className="col-span-3"
                    value={newBooking.startTime}
                    onChange={(e) => setNewBooking({...newBooking, startTime: e.target.value})}
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="endTime" className="text-right">
                    End Time
                  </Label>
                  <Input
                    id="endTime"
                    type="time"
                    className="col-span-3"
                    value={newBooking.endTime}
                    onChange={(e) => setNewBooking({...newBooking, endTime: e.target.value})}
                  />
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => {
                setIsBookingDialogOpen(false);
                setNewBooking({
                  facility: "",
                  eventName: "",
                  organizer: "",
                  date: "",
                  startTime: "",
                  endTime: "",
                  attendees: "",
                });
              }}>Cancel</Button>
              <Button onClick={handleCreateBooking}>Create Booking</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Facility Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Total Facilities</CardTitle>
            <Building className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{facilities.length}</div>
            <p className="text-xs text-muted-foreground">
              Active facilities
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Available</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-green-600">{availableFacilities}</div>
            <p className="text-xs text-muted-foreground">
              Ready for booking
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">In Use</CardTitle>
            <Users className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-orange-600">{facilitiesInUse}</div>
            <p className="text-xs text-muted-foreground">
              Currently occupied
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Maintenance</CardTitle>
            <Wrench className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-red-600">{facilitiesInMaintenance}</div>
            <p className="text-xs text-muted-foreground">
              Under maintenance
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Facilities Visual */}
      <Card className="overflow-hidden">
        <div className="relative h-48 bg-gradient-to-r from-gray-50 to-blue-50">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1676496962536-d8ef110ff6f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBidWlsZGluZyUyMGZhY2lsaXRpZXMlMjBpbnRlcmlvcnxlbnwxfHx8fDE3NTk0OTUzNzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Modern building facilities interior"
            className="w-full h-full object-cover opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          <div className="absolute bottom-4 left-4 text-white">
            <h2 className="text-white mb-2">Premium Club Facilities</h2>
            <p className="text-white/90">Exceptional spaces for memorable experiences</p>
          </div>
        </div>
      </Card>

      <Tabs defaultValue="facilities" className="space-y-4">
        <TabsList>
          <TabsTrigger value="facilities">Facilities</TabsTrigger>
          <TabsTrigger value="bookings">Bookings</TabsTrigger>
          <TabsTrigger value="maintenance">Maintenance</TabsTrigger>
        </TabsList>

        <TabsContent value="facilities" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {facilities.map((facility) => (
              <Card key={facility.id}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg">{facility.name}</CardTitle>
                      <CardDescription>{facility.type}</CardDescription>
                    </div>
                    <Badge variant={getStatusColor(facility.status)}>
                      {facility.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center gap-1">
                      <Users className="h-3 w-3" />
                      <span>{facility.capacity} people</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      <span>{facility.area}</span>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <p className="text-sm font-medium">Features:</p>
                    <div className="flex flex-wrap gap-1">
                      {facility.features.map((feature, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {facility.currentBooking && (
                    <div className="p-2 bg-orange-50 rounded text-sm">
                      <p className="font-medium">Current Booking:</p>
                      <p className="text-muted-foreground">{facility.currentBooking}</p>
                    </div>
                  )}

                  <div className="flex justify-between items-center pt-2">
                    <span className="font-medium">${facility.hourlyRate}/hour</span>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline" size="sm">
                          <Settings className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>Edit Facility</DropdownMenuItem>
                        <DropdownMenuItem>View Schedule</DropdownMenuItem>
                        <DropdownMenuItem>Schedule Maintenance</DropdownMenuItem>
                        <DropdownMenuItem>View History</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="bookings" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Upcoming Bookings</CardTitle>
              <CardDescription>Scheduled facility reservations</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Facility</TableHead>
                    <TableHead>Event</TableHead>
                    <TableHead>Organizer</TableHead>
                    <TableHead>Date & Time</TableHead>
                    <TableHead>Attendees</TableHead>
                    <TableHead>Revenue</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {bookings.map((booking) => (
                    <TableRow key={booking.id}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Building className="h-4 w-4 text-muted-foreground" />
                          {booking.facility}
                        </div>
                      </TableCell>
                      <TableCell>{booking.event}</TableCell>
                      <TableCell>{booking.organizer}</TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div>{booking.date}</div>
                          <div className="text-xs text-muted-foreground">
                            {booking.startTime} - {booking.endTime}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{booking.attendees}</TableCell>
                      <TableCell>${booking.revenue}</TableCell>
                      <TableCell>
                        <Badge variant={booking.status === "confirmed" ? "default" : "secondary"}>
                          {booking.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="maintenance" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle>Maintenance Schedule</CardTitle>
                  <CardDescription>Upcoming and ongoing maintenance tasks</CardDescription>
                </div>
                <Dialog open={isMaintenanceDialogOpen} onOpenChange={setIsMaintenanceDialogOpen}>
                  <DialogTrigger asChild>
                    <Button variant="outline" size="sm">
                      <Plus className="h-4 w-4 mr-2" />
                      Schedule Maintenance
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl">
                    <DialogHeader>
                      <DialogTitle>Schedule Maintenance</DialogTitle>
                      <DialogDescription>
                        Create a new maintenance task for a facility.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="maint-facility" className="text-right">
                          Facility
                        </Label>
                        <Select value={newMaintenance.facility} onValueChange={(value) => setNewMaintenance({...newMaintenance, facility: value})}>
                          <SelectTrigger className="col-span-3">
                            <SelectValue placeholder="Select facility" />
                          </SelectTrigger>
                          <SelectContent>
                            {facilities.map((facility) => (
                              <SelectItem key={facility.id} value={facility.id.toString()}>
                                {facility.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="task" className="text-right">
                          Task
                        </Label>
                        <Input
                          id="task"
                          placeholder="Maintenance task description"
                          className="col-span-3"
                          value={newMaintenance.task}
                          onChange={(e) => setNewMaintenance({...newMaintenance, task: e.target.value})}
                        />
                      </div>
                      <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="priority" className="text-right">
                          Priority
                        </Label>
                        <Select value={newMaintenance.priority} onValueChange={(value) => setNewMaintenance({...newMaintenance, priority: value})}>
                          <SelectTrigger className="col-span-3">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="low">Low</SelectItem>
                            <SelectItem value="medium">Medium</SelectItem>
                            <SelectItem value="high">High</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="maint-date" className="text-right">
                          Scheduled Date
                        </Label>
                        <Input
                          id="maint-date"
                          type="date"
                          className="col-span-3"
                          value={newMaintenance.scheduledDate}
                          onChange={(e) => setNewMaintenance({...newMaintenance, scheduledDate: e.target.value})}
                        />
                      </div>
                      <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="cost" className="text-right">
                          Estimated Cost
                        </Label>
                        <Input
                          id="cost"
                          type="number"
                          placeholder="0.00"
                          className="col-span-3"
                          value={newMaintenance.estimatedCost}
                          onChange={(e) => setNewMaintenance({...newMaintenance, estimatedCost: e.target.value})}
                        />
                      </div>
                      <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="contractor" className="text-right">
                          Contractor
                        </Label>
                        <Input
                          id="contractor"
                          placeholder="Contractor name"
                          className="col-span-3"
                          value={newMaintenance.contractor}
                          onChange={(e) => setNewMaintenance({...newMaintenance, contractor: e.target.value})}
                        />
                      </div>
                    </div>
                    <div className="flex justify-end gap-2">
                      <Button variant="outline" onClick={() => {
                        setIsMaintenanceDialogOpen(false);
                        setNewMaintenance({
                          facility: "",
                          task: "",
                          priority: "medium",
                          scheduledDate: "",
                          estimatedCost: "",
                          contractor: "",
                        });
                      }}>Cancel</Button>
                      <Button onClick={handleScheduleMaintenance}>Schedule</Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {maintenanceSchedule.map((maintenance) => (
                  <div key={maintenance.id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start mb-3">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h4 className="font-medium">{maintenance.facility}</h4>
                          <span className={`px-2 py-1 rounded-full text-xs ${getPriorityColor(maintenance.priority)}`}>
                            {maintenance.priority} priority
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">{maintenance.task}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        {getMaintenanceStatusIcon(maintenance.status)}
                        <Badge variant="outline">{maintenance.status}</Badge>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Scheduled Date:</span>
                        <p>{maintenance.scheduledDate}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Estimated Cost:</span>
                        <p>${maintenance.estimatedCost}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Contractor:</span>
                        <p>{maintenance.contractor}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
