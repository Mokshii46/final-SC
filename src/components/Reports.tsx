import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Progress } from "./ui/progress";
import { BarChart3, TrendingUp, Users, Calendar, Download, Target, Activity, Award } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { toast } from "sonner@2.0.3";

export function Reports() {
  const [selectedPeriod, setSelectedPeriod] = useState("month");

  const periodData = {
    week: {
      label: "This Week",
      memberRetention: "92.8%",
      eventAttendance: "72.4%",
      satisfaction: "4.6/5",
      revenue: "10.2%",
      newMembers: 4,
      totalMembers: 247,
    },
    month: {
      label: "This Month",
      memberRetention: "94.2%",
      eventAttendance: "76.8%",
      satisfaction: "4.7/5",
      revenue: "12.4%",
      newMembers: 18,
      totalMembers: 247,
    },
    quarter: {
      label: "This Quarter",
      memberRetention: "93.5%",
      eventAttendance: "74.5%",
      satisfaction: "4.65/5",
      revenue: "11.8%",
      newMembers: 52,
      totalMembers: 247,
    },
    year: {
      label: "This Year",
      memberRetention: "91.2%",
      eventAttendance: "71.2%",
      satisfaction: "4.5/5",
      revenue: "9.8%",
      newMembers: 187,
      totalMembers: 247,
    },
  };

  const currentData = periodData[selectedPeriod as keyof typeof periodData];

  const kpiMetrics = [
    {
      title: "Member Retention",
      value: currentData.memberRetention,
      change: "+2.1%",
      trend: "up",
      target: "95%",
      icon: Users,
    },
    {
      title: "Event Attendance",
      value: currentData.eventAttendance,
      change: "+5.3%",
      trend: "up",
      target: "80%",
      icon: Calendar,
    },
    {
      title: "Member Satisfaction",
      value: currentData.satisfaction,
      change: "+0.2",
      trend: "up",
      target: "4.5/5",
      icon: Award,
    },
    {
      title: "Monthly Revenue Growth",
      value: currentData.revenue,
      change: "+3.1%",
      trend: "up",
      target: "10%",
      icon: TrendingUp,
    },
  ];

  const membershipAnalytics = {
    totalMembers: currentData.totalMembers,
    newMembersThisMonth: currentData.newMembers,
    churnRate: 2.3,
    averageTenure: "2.4 years",
    demographicBreakdown: [
      { ageGroup: "18-25", count: 32, percentage: 13 },
      { ageGroup: "26-35", count: 89, percentage: 36 },
      { ageGroup: "36-45", count: 74, percentage: 30 },
      { ageGroup: "46-55", count: 35, percentage: 14 },
      { ageGroup: "55+", count: 17, percentage: 7 },
    ],
    membershipTypes: [
      { type: "Premium", count: 145, percentage: 59, revenue: 72500 },
      { type: "Standard", count: 102, percentage: 41, revenue: 25500 },
    ],
  };

  const eventAnalytics = {
    totalEvents: 28,
    averageAttendance: currentData.eventAttendance,
    topPerformingEvents: [
      { name: "Wine Tasting Evening", attendance: 95, capacity: 50, rating: 4.9 },
      { name: "Chess Tournament", attendance: 92, capacity: 40, rating: 4.7 },
      { name: "Cooking Class", attendance: 90, capacity: 20, rating: 4.8 },
      { name: "Book Club Meeting", attendance: 88, capacity: 25, rating: 4.6 },
    ],
    categoryPerformance: [
      { category: "Social", events: 12, avgAttendance: 82 },
      { category: "Educational", events: 8, avgAttendance: 78 },
      { category: "Competition", events: 4, avgAttendance: 89 },
      { category: "Formal", events: 4, avgAttendance: 75 },
    ],
  };

  const financialSummary = {
    totalRevenue: 98000,
    totalExpenses: 45200,
    netProfit: 52800,
    profitMargin: 53.9,
    revenueBySource: [
      { source: "Membership Fees", amount: 62400, percentage: 63.7 },
      { source: "Event Tickets", amount: 25200, percentage: 25.7 },
      { source: "Food & Beverage", amount: 7800, percentage: 8.0 },
      { source: "Merchandise", amount: 2600, percentage: 2.6 },
    ],
  };

  const engagementMetrics = [
    { metric: "Average Events per Member", value: "2.3", change: "+0.4" },
    { metric: "Communication Open Rate", value: "78%", change: "+5%" },
    { metric: "App Usage (Daily Active)", value: "156", change: "+12" },
    { metric: "Community Forum Posts", value: "89", change: "+23" },
  ];

  const getTrendIcon = (trend: string) => {
    return trend === "up" ? (
      <TrendingUp className="h-4 w-4 text-green-600" />
    ) : (
      <TrendingUp className="h-4 w-4 text-red-600 rotate-180" />
    );
  };

  const handleExportReport = () => {
    toast.success(`Exporting ${currentData.label} report...`);
    
    // Simulate report generation
    setTimeout(() => {
      toast.success(`Report exported successfully! Check your downloads.`);
    }, 1500);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1>Reports & Analytics</h1>
          <p className="text-muted-foreground">
            Comprehensive club performance and member insights
          </p>
        </div>
        <div className="flex gap-2">
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-[140px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">This Week</SelectItem>
              <SelectItem value="month">This Month</SelectItem>
              <SelectItem value="quarter">This Quarter</SelectItem>
              <SelectItem value="year">This Year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" onClick={handleExportReport}>
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Period Badge */}
      <div className="flex items-center gap-2">
        <Badge className="bg-gradient-to-r from-purple-500 to-pink-600 text-white">
          Showing data for: {currentData.label}
        </Badge>
      </div>

      {/* KPI Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiMetrics.map((kpi, index) => {
          const Icon = kpi.icon;
          return (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm">{kpi.title}</CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl">{kpi.value}</div>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    {getTrendIcon(kpi.trend)}
                    <span className="text-green-600">{kpi.change}</span>
                  </span>
                  <span>Target: {kpi.target}</span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Analytics Visual */}
      <Card className="overflow-hidden">
        <div className="relative h-48 bg-gradient-to-r from-blue-50 to-green-50">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmFseXRpY3MlMjBkYXNoYm9hcmQlMjByZXBvcnRzJTIwZGF0YXxlbnwxfHx8fDE3NTk0OTUzNzJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Analytics dashboard with reports and data"
            className="w-full h-full object-cover opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          <div className="absolute bottom-4 left-4 text-white">
            <h2 className="text-white mb-2">Data-Driven Club Management</h2>
            <p className="text-white/90">Make informed decisions with comprehensive analytics</p>
          </div>
        </div>
      </Card>

      <Tabs defaultValue="membership" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="membership">Membership</TabsTrigger>
          <TabsTrigger value="events">Events</TabsTrigger>
          <TabsTrigger value="financial">Financial</TabsTrigger>
          <TabsTrigger value="engagement">Engagement</TabsTrigger>
        </TabsList>

        <TabsContent value="membership" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Membership Overview</CardTitle>
                <CardDescription>Current membership statistics</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">Total Members</p>
                    <p className="text-2xl font-bold">{membershipAnalytics.totalMembers}</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">New This {selectedPeriod === "week" ? "Week" : selectedPeriod === "month" ? "Month" : selectedPeriod === "quarter" ? "Quarter" : "Year"}</p>
                    <p className="text-2xl font-bold text-green-600">+{membershipAnalytics.newMembersThisMonth}</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">Churn Rate</p>
                    <p className="text-2xl font-bold">{membershipAnalytics.churnRate}%</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">Avg. Tenure</p>
                    <p className="text-2xl font-bold">{membershipAnalytics.averageTenure}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Age Demographics</CardTitle>
                <CardDescription>Member distribution by age group</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {membershipAnalytics.demographicBreakdown.map((demo, index) => (
                  <div key={index} className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span>{demo.ageGroup}</span>
                      <span>{demo.count} members ({demo.percentage}%)</span>
                    </div>
                    <Progress value={demo.percentage} className="h-2" />
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Membership Types</CardTitle>
                <CardDescription>Revenue and distribution by membership tier</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {membershipAnalytics.membershipTypes.map((type, index) => (
                    <div key={index} className="space-y-3">
                      <div className="flex justify-between items-center">
                        <h4>{type.type} Members</h4>
                        <Badge variant={type.type === "Premium" ? "default" : "secondary"}>
                          {type.percentage}%
                        </Badge>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Members</span>
                          <span>{type.count}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Monthly Revenue</span>
                          <span>${type.revenue.toLocaleString()}</span>
                        </div>
                        <Progress value={type.percentage} className="h-2" />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="events" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Event Performance</CardTitle>
                <CardDescription>Top performing events this month</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {eventAnalytics.topPerformingEvents.map((event, index) => (
                  <div key={index} className="flex justify-between items-center p-3 border rounded-lg">
                    <div className="space-y-1">
                      <h4 className="text-sm font-medium">{event.name}</h4>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span>{event.attendance}% attendance</span>
                        <span>•</span>
                        <span>⭐ {event.rating}</span>
                      </div>
                    </div>
                    <Badge variant="outline">
                      {event.attendance}/{event.capacity}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Category Performance</CardTitle>
                <CardDescription>Average attendance by event category</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {eventAnalytics.categoryPerformance.map((category, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">{category.category}</span>
                      <span className="text-sm text-muted-foreground">
                        {category.events} events
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Progress value={category.avgAttendance} className="flex-1" />
                      <span className="text-sm font-medium w-12">
                        {category.avgAttendance}%
                      </span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Event Statistics</CardTitle>
                <CardDescription>Overall event metrics for the selected period</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center space-y-2">
                    <Calendar className="h-8 w-8 mx-auto text-muted-foreground" />
                    <div className="text-2xl font-bold">{eventAnalytics.totalEvents}</div>
                    <p className="text-sm text-muted-foreground">Total Events</p>
                  </div>
                  <div className="text-center space-y-2">
                    <Users className="h-8 w-8 mx-auto text-muted-foreground" />
                    <div className="text-2xl font-bold">{eventAnalytics.averageAttendance}</div>
                    <p className="text-sm text-muted-foreground">Avg. Attendance</p>
                  </div>
                  <div className="text-center space-y-2">
                    <Award className="h-8 w-8 mx-auto text-muted-foreground" />
                    <div className="text-2xl font-bold">4.7</div>
                    <p className="text-sm text-muted-foreground">Avg. Rating</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="financial" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Financial Summary</CardTitle>
                <CardDescription>Revenue and profit overview</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">Total Revenue</p>
                    <p className="text-2xl font-bold text-green-600">
                      ${financialSummary.totalRevenue.toLocaleString()}
                    </p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">Total Expenses</p>
                    <p className="text-2xl font-bold text-red-600">
                      ${financialSummary.totalExpenses.toLocaleString()}
                    </p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">Net Profit</p>
                    <p className="text-2xl font-bold">
                      ${financialSummary.netProfit.toLocaleString()}
                    </p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">Profit Margin</p>
                    <p className="text-2xl font-bold">{financialSummary.profitMargin}%</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Revenue Sources</CardTitle>
                <CardDescription>Breakdown of revenue by source</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {financialSummary.revenueBySource.map((source, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">{source.source}</span>
                      <span className="text-sm font-medium">
                        ${source.amount.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Progress value={source.percentage} className="flex-1" />
                      <span className="text-xs text-muted-foreground w-12">
                        {source.percentage}%
                      </span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="engagement" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5" />
                  Engagement Metrics
                </CardTitle>
                <CardDescription>Member activity and participation rates</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {engagementMetrics.map((metric, index) => (
                  <div key={index} className="flex justify-between items-center p-3 border rounded-lg">
                    <div>
                      <p className="text-sm font-medium">{metric.metric}</p>
                      <p className="text-xs text-muted-foreground">Current period</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold">{metric.value}</p>
                      <p className="text-xs text-green-600">{metric.change}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Goal Progress
                </CardTitle>
                <CardDescription>Progress towards monthly targets</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Member Retention Goal</span>
                    <span>94.2% / 95%</span>
                  </div>
                  <Progress value={94.2} className="h-2" />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Event Attendance Goal</span>
                    <span>76.8% / 80%</span>
                  </div>
                  <Progress value={76.8} className="h-2" />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Revenue Growth Goal</span>
                    <span>12.4% / 10%</span>
                  </div>
                  <Progress value={100} className="h-2" />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>New Member Goal</span>
                    <span>18 / 15</span>
                  </div>
                  <Progress value={100} className="h-2" />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
