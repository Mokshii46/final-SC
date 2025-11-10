import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Calendar, Users, TrendingUp, DollarSign, Clock, MapPin } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Member } from "./Members";
import { Event } from "./Events";

interface DashboardProps {
  members: Member[];
  events: Event[];
  setActiveTab: (tab: string) => void;
}

export function Dashboard({ members, events, setActiveTab }: DashboardProps) {
  const upcomingEvents = events.filter(e => !e.isPast).slice(0, 3);
  const recentMembers = members.slice(-4).reverse();
  
  const totalMembers = members.length;
  const activeEvents = events.filter(e => !e.isPast).length;
  const totalRevenue = events.reduce((sum, e) => sum + (e.price * e.currentAttendees), 0);
  const engagementRate = members.length > 0 
    ? Math.round((members.filter(m => m.eventsAttended > 0).length / members.length) * 100)
    : 0;
  const stats = [
    {
      title: "Total Members",
      value: totalMembers.toString(),
      change: "+12%",
      changeType: "positive" as const,
      icon: Users,
      color: "from-emerald-500 to-cyan-600",
      bgColor: "bg-emerald-50",
      textColor: "text-emerald-600"
    },
    {
      title: "Active Events",
      value: activeEvents.toString(),
      change: "+3",
      changeType: "positive" as const,
      icon: Calendar,
      color: "from-violet-500 to-purple-600",
      bgColor: "bg-violet-50",
      textColor: "text-violet-600"
    },
    {
      title: "Monthly Revenue",
      value: `$${totalRevenue.toLocaleString()}`,
      change: "+8.2%",
      changeType: "positive" as const,
      icon: DollarSign,
      color: "from-amber-500 to-orange-600",
      bgColor: "bg-amber-50",
      textColor: "text-amber-600"
    },
    {
      title: "Engagement Rate",
      value: `${engagementRate}%`,
      change: "+5.4%",
      changeType: "positive" as const,
      icon: TrendingUp,
      color: "from-indigo-500 to-blue-600",
      bgColor: "bg-indigo-50",
      textColor: "text-indigo-600"
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1>Club Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back! Here's what's happening at your social club.
        </p>
      </div>

      {/* Hero Image */}
      <Card className="overflow-hidden">
        <div className="relative h-48 bg-gradient-to-r from-primary/20 to-secondary/20">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1555069855-e580a9adbf43?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZW9wbGUlMjBzb2NpYWxpemluZyUyMGNsdWIlMjBtZWV0aW5nfGVufDF8fHx8MTc1OTQyOTgzN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Club members socializing"
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-4 left-4 text-white">
            <h2 className="text-white mb-2">Building Connections, Creating Memories</h2>
            <p className="text-white/90">Your community hub for events, networking, and friendship</p>
          </div>
        </div>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title} className="relative overflow-hidden border-0 shadow-lg">
              <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${stat.color} opacity-10 rounded-bl-3xl`}></div>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm text-gray-600">{stat.title}</CardTitle>
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg`}>
                  <Icon className="h-5 w-5 text-white" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
                <p className="text-sm flex items-center gap-1 mt-1">
                  <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-medium">
                    {stat.change}
                  </span>
                  <span className="text-gray-500">from last month</span>
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Events */}
        <Card className="border-0 shadow-lg">
          <CardHeader className="bg-gradient-to-r from-violet-50 to-purple-50 rounded-t-lg">
            <CardTitle className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-violet-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Calendar className="h-4 w-4 text-white" />
              </div>
              Upcoming Events
            </CardTitle>
            <CardDescription>Next events scheduled for the club</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 p-6">
            {upcomingEvents.map((event, index) => {
              const eventColors = [
                'from-violet-100 to-purple-100 border-violet-200',
                'from-cyan-100 to-blue-100 border-cyan-200',
                'from-emerald-100 to-green-100 border-emerald-200'
              ];
              return (
                <div key={event.id} className={`p-4 border-l-4 rounded-lg bg-gradient-to-r ${eventColors[index % 3]}`}>
                  <div className="space-y-2">
                    <h4 className="font-semibold text-gray-900">{event.title}</h4>
                    <div className="flex flex-wrap items-center gap-3 text-sm text-gray-600">
                      <span className="flex items-center gap-1 bg-white/50 px-2 py-1 rounded-md">
                        <Calendar className="h-3 w-3" />
                        {event.date}
                      </span>
                      <span className="flex items-center gap-1 bg-white/50 px-2 py-1 rounded-md">
                        <Clock className="h-3 w-3" />
                        {event.time}
                      </span>
                      <span className="flex items-center gap-1 bg-white/50 px-2 py-1 rounded-md">
                        <MapPin className="h-3 w-3" />
                        {event.location}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-gray-600 bg-white/50 px-2 py-1 rounded-md">
                        {event.attendees} attendees
                      </span>
                      <Badge className={`${event.status === "confirmed" 
                        ? "bg-green-500 hover:bg-green-600" 
                        : "bg-gray-500 hover:bg-gray-600"} text-white border-0`}>
                        {event.status}
                      </Badge>
                    </div>
                  </div>
                </div>
              );
            })}
            <Button 
              className="w-full bg-gradient-to-r from-violet-500 to-purple-600 hover:from-violet-600 hover:to-purple-700 text-white border-0"
              onClick={() => setActiveTab("events")}
            >
              View All Events
            </Button>
          </CardContent>
        </Card>

        {/* Recent Members */}
        <Card className="border-0 shadow-lg">
          <CardHeader className="bg-gradient-to-r from-emerald-50 to-cyan-50 rounded-t-lg">
            <CardTitle className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-cyan-600 rounded-lg flex items-center justify-center">
                <Users className="h-4 w-4 text-white" />
              </div>
              Recent Members
            </CardTitle>
            <CardDescription>New members who joined recently</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 p-6">
            {recentMembers.map((member, index) => {
              const avatarColors = [
                'from-emerald-500 to-cyan-600',
                'from-violet-500 to-purple-600',
                'from-amber-500 to-orange-600',
                'from-pink-500 to-rose-600'
              ];
              return (
                <div key={index} className="flex items-center justify-between p-3 bg-gradient-to-r from-gray-50 to-slate-50 rounded-lg border">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 bg-gradient-to-br ${avatarColors[index % 4]} rounded-full flex items-center justify-center shadow-md`}>
                      <span className="text-white font-medium text-sm">
                        {member.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">{member.name}</h4>
                      <p className="text-sm text-gray-500">Joined {member.joinDate}</p>
                    </div>
                  </div>
                  <Badge className={`${member.memberType === "Premium" 
                    ? "bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700" 
                    : "bg-gradient-to-r from-slate-500 to-gray-600 hover:from-slate-600 hover:to-gray-700"} text-white border-0`}>
                    {member.memberType}
                  </Badge>
                </div>
              );
            })}
            <Button 
              className="w-full bg-gradient-to-r from-emerald-500 to-cyan-600 hover:from-emerald-600 hover:to-cyan-700 text-white border-0"
              onClick={() => setActiveTab("members")}
            >
              View All Members
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}