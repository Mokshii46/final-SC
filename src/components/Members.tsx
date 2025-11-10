import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Search, Plus, Mail, Phone, MoreHorizontal, Filter } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { toast } from "sonner@2.0.3";
import { createMember, updateMember, deleteMember } from "../utils/database";

export interface Member {
  id: number;
  name: string;
  email: string;
  phone: string;
  memberType: "Premium" | "Standard";
  joinDate: string;
  status: "active" | "inactive";
  eventsAttended: number;
}

interface MembersProps {
  members: Member[];
  setMembers: React.Dispatch<React.SetStateAction<Member[]>>;
}

export function Members({ members, setMembers }: MembersProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  
  // Form state
  const [newMemberName, setNewMemberName] = useState("");
  const [newMemberEmail, setNewMemberEmail] = useState("");
  const [newMemberPhone, setNewMemberPhone] = useState("");
  const [newMemberType, setNewMemberType] = useState<"Premium" | "Standard">("Standard");

  const totalMembers = members.length;
  const premiumMembers = members.filter(m => m.memberType === "Premium").length;
  const standardMembers = members.filter(m => m.memberType === "Standard").length;
  const newThisMonth = members.filter(m => {
    const joinDate = new Date(m.joinDate);
    const now = new Date();
    return joinDate.getMonth() === now.getMonth() && joinDate.getFullYear() === now.getFullYear();
  }).length;

  const memberStats = [
    { label: "Total Members", value: totalMembers.toString(), color: "from-emerald-500 to-cyan-600" },
    { label: "Premium", value: premiumMembers.toString(), color: "from-amber-500 to-orange-600" },
    { label: "Standard", value: standardMembers.toString(), color: "from-indigo-500 to-purple-600" },
    { label: "New This Month", value: newThisMonth.toString(), color: "from-violet-500 to-pink-600" }
  ];

  const handleAddMember = async () => {
    if (!newMemberName || !newMemberEmail || !newMemberPhone) {
      toast.error("Please fill in all fields");
      return;
    }

    try {
      const newMember: Member = {
        id: Date.now(),
        name: newMemberName,
        email: newMemberEmail,
        phone: newMemberPhone,
        memberType: newMemberType,
        joinDate: new Date().toISOString().split('T')[0],
        status: "active",
        eventsAttended: 0,
      };

      await createMember(newMember);
      setMembers([...members, newMember]);
      toast.success(`${newMemberName} has been added successfully!`);
      
      // Reset form
      setNewMemberName("");
      setNewMemberEmail("");
      setNewMemberPhone("");
      setNewMemberType("Standard");
      setIsDialogOpen(false);
    } catch (error) {
      console.error("Error adding member:", error);
      toast.error("Failed to add member");
    }
  };

  const handleRemoveMember = async (id: number, name: string) => {
    try {
      await deleteMember(String(id));
      setMembers(members.filter(m => m.id !== id));
      toast.success(`${name} has been removed`);
    } catch (error) {
      console.error("Error removing member:", error);
      toast.error("Failed to remove member");
    }
  };

  const handleToggleStatus = async (id: number) => {
    try {
      const member = members.find(m => m.id === id);
      if (!member) return;
      
      const newStatus = member.status === "active" ? "inactive" : "active";
      await updateMember(String(id), { status: newStatus });
      
      setMembers(members.map(m => 
        m.id === id 
          ? { ...m, status: newStatus as "active" | "inactive" }
          : m
      ));
      toast.success("Member status updated");
    } catch (error) {
      console.error("Error updating member status:", error);
      toast.error("Failed to update member status");
    }
  };

  const filteredMembers = members.filter((member) => {
    const matchesSearch = member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         member.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === "all" || member.memberType.toLowerCase() === filterType;
    return matchesSearch && matchesFilter;
  });

  const getInitials = (name: string) => {
    return name.split(" ").map(n => n[0]).join("").toUpperCase();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="bg-gradient-to-r from-emerald-600 to-cyan-600 bg-clip-text text-transparent">
            Members
          </h1>
          <p className="text-muted-foreground">
            Manage your club members and their information
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-to-r from-emerald-500 to-cyan-600 hover:from-emerald-600 hover:to-cyan-700 text-white border-0">
              <Plus className="h-4 w-4 mr-2" />
              Add Member
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-cyan-600 rounded-lg flex items-center justify-center">
                  <Plus className="h-4 w-4 text-white" />
                </div>
                Add New Member
              </DialogTitle>
              <DialogDescription>
                Enter the details for the new club member.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right">
                  Name
                </Label>
                <Input
                  id="name"
                  placeholder="Full name"
                  className="col-span-3"
                  value={newMemberName}
                  onChange={(e) => setNewMemberName(e.target.value)}
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="email" className="text-right">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="email@example.com"
                  className="col-span-3"
                  value={newMemberEmail}
                  onChange={(e) => setNewMemberEmail(e.target.value)}
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="phone" className="text-right">
                  Phone
                </Label>
                <Input
                  id="phone"
                  placeholder="+1 (555) 123-4567"
                  className="col-span-3"
                  value={newMemberPhone}
                  onChange={(e) => setNewMemberPhone(e.target.value)}
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="memberType" className="text-right">
                  Membership
                </Label>
                <Select value={newMemberType.toLowerCase()} onValueChange={(v) => setNewMemberType(v === "premium" ? "Premium" : "Standard")}>
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Select membership type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="standard">Standard</SelectItem>
                    <SelectItem value="premium">Premium</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
              <Button onClick={handleAddMember}>Add Member</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {memberStats.map((stat, index) => (
          <Card key={stat.label} className="border-0 shadow-lg overflow-hidden">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg`}>
                  <span className="text-2xl font-bold text-white">{stat.value}</span>
                </div>
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                    <div 
                      className={`h-2 rounded-full bg-gradient-to-r ${stat.color}`}
                      style={{ width: `${Math.min((parseInt(stat.value) / 247) * 100, 100)}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Search and Filter */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search members..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-[200px]">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Members</SelectItem>
                <SelectItem value="premium">Premium</SelectItem>
                <SelectItem value="standard">Standard</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Members Table */}
      <Card>
        <CardHeader>
          <CardTitle>Club Members ({filteredMembers.length})</CardTitle>
          <CardDescription>
            A list of all club members with their details and status
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Member</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Membership</TableHead>
                <TableHead>Join Date</TableHead>
                <TableHead>Events</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="w-[50px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredMembers.map((member) => (
                <TableRow key={member.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="ring-2 ring-emerald-200">
                        <AvatarFallback className="bg-gradient-to-br from-emerald-500 to-cyan-600 text-white">
                          {getInitials(member.name)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium">{member.name}</div>
                        <div className="text-sm text-muted-foreground">ID: {member.id}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="flex items-center gap-1 text-sm">
                        <Mail className="h-3 w-3" />
                        {member.email}
                      </div>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Phone className="h-3 w-3" />
                        {member.phone}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={`${member.memberType === "Premium" 
                      ? "bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700" 
                      : "bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700"} text-white border-0`}>
                      {member.memberType}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm bg-slate-100 px-2 py-1 rounded-md">{member.joinDate}</span>
                  </TableCell>
                  <TableCell>
                    <span className="bg-violet-100 text-violet-700 px-2 py-1 rounded-full text-sm font-medium">
                      {member.eventsAttended}
                    </span>
                  </TableCell>
                  <TableCell>
                    <Badge className={`${member.status === "active" 
                      ? "bg-green-500 hover:bg-green-600" 
                      : "bg-gray-500 hover:bg-gray-600"} text-white border-0`}>
                      {member.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => toast.info("Edit functionality coming soon")}>Edit Member</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => toast.info("Profile view coming soon")}>View Profile</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleToggleStatus(member.id)}>
                          {member.status === "active" ? "Deactivate" : "Activate"} Member
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => toast.info("Message sent!")}>Send Message</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive" onClick={() => handleRemoveMember(member.id, member.name)}>
                          Remove Member
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}