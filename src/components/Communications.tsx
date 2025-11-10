import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Switch } from "./ui/switch";
import { MessageSquare, Send, Plus, Mail, Users, Eye, Clock, Edit, Trash2 } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { toast } from "sonner@2.0.3";
import { Message } from "../App";

interface Announcement {
  id: number;
  title: string;
  content: string;
  type: string;
  audience: string;
  status: string;
  sentDate: string | null;
  openRate: number;
  clickRate: number;
}

interface MessageTemplate {
  id: number;
  name: string;
  category: string;
  subject: string;
  preview: string;
  content?: string;
}

interface CommunicationsProps {
  messages?: Message[];
  setMessages?: React.Dispatch<React.SetStateAction<Message[]>>;
}

export function Communications({ messages: globalMessages, setMessages: setGlobalMessages }: CommunicationsProps) {
  const [selectedTemplate, setSelectedTemplate] = useState("");
  const [isMessageDialogOpen, setIsMessageDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isTemplateDialogOpen, setIsTemplateDialogOpen] = useState(false);
  const [editingAnnouncement, setEditingAnnouncement] = useState<Announcement | null>(null);
  const [editingTemplate, setEditingTemplate] = useState<MessageTemplate | null>(null);

  // New message form state
  const [newMessage, setNewMessage] = useState({
    type: "",
    audience: "",
    subject: "",
    content: "",
    scheduled: false,
    scheduleDate: "",
  });

  const [announcements, setAnnouncements] = useState<Announcement[]>(() => {
    const stored = localStorage.getItem('club_announcements');
    if (stored) {
      return JSON.parse(stored);
    }
    return [
      {
        id: 1,
        title: "Annual Gala Dinner - Save the Date",
        content: "Join us for our spectacular Annual Gala Dinner on November 15th...",
        type: "announcement",
        audience: "All Members",
        status: "sent",
        sentDate: "2024-10-25",
        openRate: 78,
        clickRate: 12,
      },
      {
        id: 2,
        title: "New Chess Tournament Registration Open",
        content: "Registration is now open for our monthly chess tournament...",
        type: "event",
        audience: "Chess Club Members",
        status: "sent",
        sentDate: "2024-10-20",
        openRate: 85,
        clickRate: 24,
      },
      {
        id: 3,
        title: "Facility Maintenance Schedule",
        content: "Please be advised of scheduled maintenance on November 5th...",
        type: "notice",
        audience: "All Members",
        status: "draft",
        sentDate: null,
        openRate: 0,
        clickRate: 0,
      },
      {
        id: 4,
        title: "Welcome Package for New Members",
        content: "Welcome to our social club! Here's everything you need to know...",
        type: "welcome",
        audience: "New Members",
        status: "scheduled",
        sentDate: "2024-11-10",
        openRate: 0,
        clickRate: 0,
      },
    ];
  });

  const [messageTemplates, setMessageTemplates] = useState<MessageTemplate[]>(() => {
    const stored = localStorage.getItem('club_templates');
    if (stored) {
      return JSON.parse(stored);
    }
    return [
      {
        id: 1,
        name: "Event Reminder",
        category: "events",
        subject: "Don't forget: {event_name} tomorrow!",
        preview: "This is a friendly reminder about your upcoming event...",
        content: "Dear Member,\n\nThis is a friendly reminder that you have an upcoming event tomorrow.\n\nBest regards,\nClub Team",
      },
      {
        id: 2,
        name: "Welcome New Member",
        category: "onboarding",
        subject: "Welcome to {club_name}!",
        preview: "We're excited to have you join our community...",
        content: "Welcome to our club! We're thrilled to have you as a member.",
      },
      {
        id: 3,
        name: "Payment Reminder",
        category: "billing",
        subject: "Membership Payment Due",
        preview: "Your membership payment is due in 3 days...",
        content: "Your membership payment is due soon. Please update your payment information.",
      },
      {
        id: 4,
        name: "Newsletter Template",
        category: "newsletter",
        subject: "{club_name} Monthly Newsletter",
        preview: "Here's what's happening this month at our club...",
        content: "Check out what's new this month at the club!",
      },
    ];
  });

  // Save announcements to localStorage
  useEffect(() => {
    localStorage.setItem('club_announcements', JSON.stringify(announcements));
  }, [announcements]);

  // Save templates to localStorage
  useEffect(() => {
    localStorage.setItem('club_templates', JSON.stringify(messageTemplates));
  }, [messageTemplates]);

  const recentMessages = [
    {
      id: 1,
      sender: "Club Admin",
      recipient: "Sarah Chen",
      subject: "Event Registration Confirmation",
      timestamp: "2024-11-02 10:30",
      status: "read",
      type: "individual",
    },
    {
      id: 2,
      sender: "Event Manager",
      recipient: "All Premium Members",
      subject: "Exclusive Wine Tasting Preview",
      timestamp: "2024-11-01 16:45",
      status: "sent",
      type: "group",
    },
    {
      id: 3,
      sender: "Club Admin",
      recipient: "David Wilson",
      subject: "Membership Renewal Notice",
      timestamp: "2024-10-30 09:15",
      status: "delivered",
      type: "individual",
    },
  ];

  const handleCreateMessage = () => {
    if (!newMessage.type || !newMessage.audience || !newMessage.subject || !newMessage.content) {
      toast.error("Please fill in all required fields");
      return;
    }

    const newAnnouncement: Announcement = {
      id: announcements.length + 1,
      title: newMessage.subject,
      content: newMessage.content,
      type: newMessage.type,
      audience: newMessage.audience,
      status: newMessage.scheduled ? "scheduled" : "sent",
      sentDate: newMessage.scheduled ? newMessage.scheduleDate : new Date().toISOString().split('T')[0],
      openRate: 0,
      clickRate: 0,
    };

    setAnnouncements([newAnnouncement, ...announcements]);
    
    // Also add to global messages for users to see
    if (setGlobalMessages && globalMessages) {
      const userMessage: Message = {
        id: (globalMessages.length + 1),
        from: "Club Admin",
        subject: newMessage.subject,
        date: new Date().toISOString().split('T')[0],
        read: false,
        preview: newMessage.content.substring(0, 60) + "...",
        content: newMessage.content,
        recipients: [newMessage.audience.toLowerCase().replace(" ", "-")],
      };
      setGlobalMessages([userMessage, ...globalMessages]);
    }
    
    toast.success(newMessage.scheduled ? "Message scheduled successfully!" : "Message sent successfully!");
    
    setNewMessage({
      type: "",
      audience: "",
      subject: "",
      content: "",
      scheduled: false,
      scheduleDate: "",
    });
    setSelectedTemplate("");
    setIsMessageDialogOpen(false);
  };

  const handleEditAnnouncement = (announcement: Announcement) => {
    setEditingAnnouncement(announcement);
    setIsEditDialogOpen(true);
  };

  const handleSaveAnnouncement = () => {
    if (!editingAnnouncement) return;

    setAnnouncements(announcements.map(a => 
      a.id === editingAnnouncement.id ? editingAnnouncement : a
    ));
    toast.success("Announcement updated successfully!");
    setIsEditDialogOpen(false);
    setEditingAnnouncement(null);
  };

  const handleDeleteAnnouncement = (id: number) => {
    setAnnouncements(announcements.filter(a => a.id !== id));
    toast.success("Announcement deleted successfully!");
  };

  const handleEditTemplate = (template: MessageTemplate) => {
    setEditingTemplate(template);
    setIsTemplateDialogOpen(true);
  };

  const handleSaveTemplate = () => {
    if (!editingTemplate) return;

    setMessageTemplates(messageTemplates.map(t => 
      t.id === editingTemplate.id ? editingTemplate : t
    ));
    toast.success("Template updated successfully!");
    setIsTemplateDialogOpen(false);
    setEditingTemplate(null);
  };

  const handleUseTemplate = (template: MessageTemplate) => {
    setNewMessage({
      ...newMessage,
      subject: template.subject,
      content: template.content || "",
    });
    setSelectedTemplate(template.id.toString());
    setIsMessageDialogOpen(true);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "sent":
        return "default";
      case "draft":
        return "secondary";
      case "scheduled":
        return "outline";
      default:
        return "secondary";
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "announcement":
        return "bg-blue-100 text-blue-800";
      case "event":
        return "bg-green-100 text-green-800";
      case "notice":
        return "bg-orange-100 text-orange-800";
      case "welcome":
        return "bg-purple-100 text-purple-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1>Communications</h1>
          <p className="text-muted-foreground">
            Send messages, announcements, and newsletters to your members
          </p>
        </div>
        <Dialog open={isMessageDialogOpen} onOpenChange={setIsMessageDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Create Message
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-3xl">
            <DialogHeader>
              <DialogTitle>Create New Message</DialogTitle>
              <DialogDescription>
                Send a message, announcement, or newsletter to your members.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="messageType" className="text-right">
                  Type
                </Label>
                <Select value={newMessage.type} onValueChange={(value) => setNewMessage({...newMessage, type: value})}>
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Select message type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="announcement">Announcement</SelectItem>
                    <SelectItem value="event">Event Notification</SelectItem>
                    <SelectItem value="newsletter">Newsletter</SelectItem>
                    <SelectItem value="individual">Individual Message</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="audience" className="text-right">
                  Audience
                </Label>
                <Select value={newMessage.audience} onValueChange={(value) => setNewMessage({...newMessage, audience: value})}>
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Select audience" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="All Members">All Members</SelectItem>
                    <SelectItem value="Premium Members">Premium Members</SelectItem>
                    <SelectItem value="Standard Members">Standard Members</SelectItem>
                    <SelectItem value="New Members">New Members</SelectItem>
                    <SelectItem value="Custom Group">Custom Group</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="template" className="text-right">
                  Template
                </Label>
                <Select value={selectedTemplate} onValueChange={(value) => {
                  setSelectedTemplate(value);
                  const template = messageTemplates.find(t => t.id.toString() === value);
                  if (template) {
                    setNewMessage({
                      ...newMessage,
                      subject: template.subject,
                      content: template.content || "",
                    });
                  }
                }}>
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Choose a template (optional)" />
                  </SelectTrigger>
                  <SelectContent>
                    {messageTemplates.map((template) => (
                      <SelectItem key={template.id} value={template.id.toString()}>
                        {template.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="subject" className="text-right">
                  Subject
                </Label>
                <Input
                  id="subject"
                  placeholder="Message subject"
                  className="col-span-3"
                  value={newMessage.subject}
                  onChange={(e) => setNewMessage({...newMessage, subject: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-4 items-start gap-4">
                <Label htmlFor="content" className="text-right">
                  Content
                </Label>
                <Textarea
                  id="content"
                  placeholder="Write your message content here..."
                  className="col-span-3 min-h-[120px]"
                  value={newMessage.content}
                  onChange={(e) => setNewMessage({...newMessage, content: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label className="text-right">
                  Schedule
                </Label>
                <div className="col-span-3 flex items-center space-x-2">
                  <Switch 
                    id="schedule" 
                    checked={newMessage.scheduled}
                    onCheckedChange={(checked) => setNewMessage({...newMessage, scheduled: checked})}
                  />
                  <Label htmlFor="schedule" className="text-sm">
                    Schedule for later
                  </Label>
                  {newMessage.scheduled && (
                    <Input 
                      type="datetime-local" 
                      className="ml-4 w-auto" 
                      value={newMessage.scheduleDate}
                      onChange={(e) => setNewMessage({...newMessage, scheduleDate: e.target.value})}
                    />
                  )}
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => {
                setIsMessageDialogOpen(false);
                setNewMessage({
                  type: "",
                  audience: "",
                  subject: "",
                  content: "",
                  scheduled: false,
                  scheduleDate: "",
                });
              }}>Cancel</Button>
              <Button onClick={handleCreateMessage}>
                <Send className="h-4 w-4 mr-2" />
                {newMessage.scheduled ? "Schedule" : "Send Now"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Communication Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Messages Sent</CardTitle>
            <Send className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">247</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+12%</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Open Rate</CardTitle>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">78%</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+5%</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Active Subscribers</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">238</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+8</span> new this month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Templates</CardTitle>
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{messageTemplates.length}</div>
            <p className="text-xs text-muted-foreground">
              Ready to use
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Communication Visual */}
      <Card className="overflow-hidden">
        <div className="relative h-48 bg-gradient-to-r from-blue-50 to-purple-50">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1705658372220-6c7f1df6f72b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tdW5pY2F0aW9uJTIwbWVzc2FnaW5nJTIwbmV3c2xldHRlcnxlbnwxfHx8fDE3NTk0OTUzNjh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Communication and messaging"
            className="w-full h-full object-cover opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          <div className="absolute bottom-4 left-4 text-white">
            <h2 className="text-white mb-2">Stay Connected with Your Members</h2>
            <p className="text-white/90">Effective communication drives engagement and community</p>
          </div>
        </div>
      </Card>

      <Tabs defaultValue="announcements" className="space-y-4">
        <TabsList>
          <TabsTrigger value="announcements">Announcements</TabsTrigger>
          <TabsTrigger value="templates">Templates</TabsTrigger>
          <TabsTrigger value="messages">Recent Messages</TabsTrigger>
        </TabsList>

        <TabsContent value="announcements" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Recent Announcements</CardTitle>
              <CardDescription>Manage your club announcements and communications</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {announcements.map((announcement) => (
                  <div key={announcement.id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex items-center gap-2">
                        <h4>{announcement.title}</h4>
                        <Badge variant={getStatusColor(announcement.status)}>
                          {announcement.status}
                        </Badge>
                        <span className={`px-2 py-1 rounded-full text-xs ${getTypeColor(announcement.type)}`}>
                          {announcement.type}
                        </span>
                      </div>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleEditAnnouncement(announcement)}>
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem>Duplicate</DropdownMenuItem>
                          <DropdownMenuItem>View Analytics</DropdownMenuItem>
                          <DropdownMenuItem 
                            className="text-destructive"
                            onClick={() => handleDeleteAnnouncement(announcement.id)}
                          >
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">
                      {announcement.content}
                    </p>
                    <div className="flex justify-between items-center text-sm">
                      <div className="flex items-center gap-4">
                        <span>Audience: {announcement.audience}</span>
                        {announcement.sentDate && (
                          <span>Sent: {announcement.sentDate}</span>
                        )}
                      </div>
                      {announcement.status === "sent" && (
                        <div className="flex items-center gap-4 text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Eye className="h-3 w-3" />
                            {announcement.openRate}% opened
                          </span>
                          <span>{announcement.clickRate}% clicked</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="templates" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle>Message Templates</CardTitle>
                  <CardDescription>Pre-designed templates for common communications</CardDescription>
                </div>
                <Button variant="outline" size="sm" onClick={() => {
                  setEditingTemplate({
                    id: messageTemplates.length + 1,
                    name: "",
                    category: "general",
                    subject: "",
                    preview: "",
                    content: "",
                  });
                  setIsTemplateDialogOpen(true);
                }}>
                  <Plus className="h-4 w-4 mr-2" />
                  New Template
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {messageTemplates.map((template) => (
                  <div key={template.id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h4>{template.name}</h4>
                      <Badge variant="outline">{template.category}</Badge>
                    </div>
                    <div className="space-y-2">
                      <p className="text-sm font-medium">Subject: {template.subject}</p>
                      <p className="text-sm text-muted-foreground">{template.preview}</p>
                    </div>
                    <div className="flex justify-end gap-2 mt-4">
                      <Button variant="outline" size="sm" onClick={() => handleEditTemplate(template)}>
                        Edit
                      </Button>
                      <Button size="sm" onClick={() => handleUseTemplate(template)}>
                        Use Template
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="messages" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Recent Messages</CardTitle>
              <CardDescription>Track your recent communication activity</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>From</TableHead>
                    <TableHead>To</TableHead>
                    <TableHead>Subject</TableHead>
                    <TableHead>Time</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Type</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentMessages.map((message) => (
                    <TableRow key={message.id}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Avatar className="h-6 w-6">
                            <AvatarFallback className="text-xs">
                              {message.sender.split(" ").map(n => n[0]).join("")}
                            </AvatarFallback>
                          </Avatar>
                          <span className="text-sm">{message.sender}</span>
                        </div>
                      </TableCell>
                      <TableCell>{message.recipient}</TableCell>
                      <TableCell>{message.subject}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          {message.timestamp}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={message.status === "read" ? "default" : "secondary"}>
                          {message.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{message.type}</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Edit Announcement Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Edit Announcement</DialogTitle>
            <DialogDescription>
              Update the announcement details.
            </DialogDescription>
          </DialogHeader>
          {editingAnnouncement && (
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="edit-title" className="text-right">
                  Title
                </Label>
                <Input
                  id="edit-title"
                  className="col-span-3"
                  value={editingAnnouncement.title}
                  onChange={(e) => setEditingAnnouncement({...editingAnnouncement, title: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-4 items-start gap-4">
                <Label htmlFor="edit-content" className="text-right">
                  Content
                </Label>
                <Textarea
                  id="edit-content"
                  className="col-span-3 min-h-[120px]"
                  value={editingAnnouncement.content}
                  onChange={(e) => setEditingAnnouncement({...editingAnnouncement, content: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label className="text-right">Audience</Label>
                <Input
                  className="col-span-3"
                  value={editingAnnouncement.audience}
                  onChange={(e) => setEditingAnnouncement({...editingAnnouncement, audience: e.target.value})}
                />
              </div>
            </div>
          )}
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => {
              setIsEditDialogOpen(false);
              setEditingAnnouncement(null);
            }}>Cancel</Button>
            <Button onClick={handleSaveAnnouncement}>Save Changes</Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Edit/Create Template Dialog */}
      <Dialog open={isTemplateDialogOpen} onOpenChange={setIsTemplateDialogOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>{editingTemplate?.id && editingTemplate.id <= messageTemplates.length ? "Edit" : "Create"} Template</DialogTitle>
            <DialogDescription>
              {editingTemplate?.id && editingTemplate.id <= messageTemplates.length ? "Update" : "Create a new"} message template.
            </DialogDescription>
          </DialogHeader>
          {editingTemplate && (
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="template-name" className="text-right">
                  Name
                </Label>
                <Input
                  id="template-name"
                  className="col-span-3"
                  value={editingTemplate.name}
                  onChange={(e) => setEditingTemplate({...editingTemplate, name: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="template-subject" className="text-right">
                  Subject
                </Label>
                <Input
                  id="template-subject"
                  className="col-span-3"
                  value={editingTemplate.subject}
                  onChange={(e) => setEditingTemplate({...editingTemplate, subject: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-4 items-start gap-4">
                <Label htmlFor="template-content" className="text-right">
                  Content
                </Label>
                <Textarea
                  id="template-content"
                  className="col-span-3 min-h-[120px]"
                  value={editingTemplate.content}
                  onChange={(e) => setEditingTemplate({...editingTemplate, content: e.target.value})}
                />
              </div>
            </div>
          )}
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => {
              setIsTemplateDialogOpen(false);
              setEditingTemplate(null);
            }}>Cancel</Button>
            <Button onClick={handleSaveTemplate}>Save Template</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
