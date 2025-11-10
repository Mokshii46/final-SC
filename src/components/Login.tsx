import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Alert, AlertDescription } from "./ui/alert";
import { Badge } from "./ui/badge";
import { Eye, EyeOff, Shield, Users } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface LoginProps {
  onLogin: (user: AdminUser) => void;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: string;
  permissions: string[];
  clubName: string;
  avatar: string;
  userType: "admin" | "user";
}

const sampleAdmins: AdminUser[] = [
  {
    id: "1",
    name: "John Doe",
    email: "john.doe@grandview.club",
    role: "Super Administrator",
    permissions: ["all"],
    clubName: "Grandview Social Club",
    avatar: "JD",
    userType: "admin",
  },
  {
    id: "2", 
    name: "Sarah Chen",
    email: "sarah.chen@grandview.club",
    role: "Events Manager",
    permissions: ["events", "communications", "reports"],
    clubName: "Grandview Social Club",
    avatar: "SC",
    userType: "admin",
  },
  {
    id: "3",
    name: "Michael Rodriguez",
    email: "michael.rodriguez@grandview.club", 
    role: "Finance Manager",
    permissions: ["finance", "reports", "members"],
    clubName: "Grandview Social Club",
    avatar: "MR",
    userType: "admin",
  },
  {
    id: "4",
    name: "Emily Watson",
    email: "emily.watson@grandview.club",
    role: "Facilities Manager", 
    permissions: ["facilities", "reports"],
    clubName: "Grandview Social Club",
    avatar: "EW",
    userType: "admin",
  },
  {
    id: "5",
    name: "David Park",
    email: "david.park@riverside.club",
    role: "Club Manager",
    permissions: ["members", "events", "communications", "facilities"],
    clubName: "Riverside Country Club", 
    avatar: "DP",
    userType: "admin",
  },
  // User/Member accounts
  {
    id: "6",
    name: "Alice Johnson",
    email: "alice.member@grandview.club",
    role: "Premium Member",
    permissions: [],
    clubName: "Grandview Social Club",
    avatar: "AJ",
    userType: "user",
  },
  {
    id: "7",
    name: "Robert Taylor",
    email: "robert.member@grandview.club",
    role: "Standard Member",
    permissions: [],
    clubName: "Grandview Social Club",
    avatar: "RT",
    userType: "user",
  },
];

export function Login({ onLogin }: LoginProps) {
  const [credentials, setCredentials] = useState({
    email: "",
    password: "",
    club: ""
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [loginType, setLoginType] = useState<"admin" | "user">("admin");

  const clubOptions = [
    "Grandview Social Club",
    "Riverside Country Club", 
    "Metropolitan Elite Club",
    "Heritage Club & Resort"
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    // Simulate API call
    setTimeout(() => {
      // Find matching admin/user (simplified authentication)
      const user = sampleAdmins.find(
        admin => admin.email.toLowerCase() === credentials.email.toLowerCase() && admin.userType === loginType
      );

      if (user && credentials.password) {
        onLogin(user);
      } else {
        setError("Invalid email or password. Please try again.");
      }
      setIsLoading(false);
    }, 1500);
  };

  const handleDemoLogin = (adminId: string) => {
    const user = sampleAdmins.find(a => a.id === adminId);
    if (user) {
      setIsLoading(true);
      setTimeout(() => {
        onLogin(user);
        setIsLoading(false);
      }, 1000);
    }
  };

  const adminAccounts = sampleAdmins.filter(a => a.userType === "admin").slice(0, 4);
  const userAccounts = sampleAdmins.filter(a => a.userType === "user");

  return (
    <div className="min-h-screen flex">
      {/* Left side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center space-y-4">
            <div className="mx-auto w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
              <Shield className="h-8 w-8 text-white" />
            </div>
            <div>
              <CardTitle className="text-2xl bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Welcome Back
              </CardTitle>
              <CardDescription>
                Sign in to your club {loginType === "admin" ? "administration panel" : "member portal"}
              </CardDescription>
            </div>
          </CardHeader>
          
          <CardContent className="space-y-6">
            {error && (
              <Alert className="border-destructive/50 text-destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            {/* Login Type Toggle */}
            <div className="flex gap-2 p-1 bg-muted rounded-lg">
              <Button
                type="button"
                variant={loginType === "admin" ? "default" : "ghost"}
                className={`flex-1 ${loginType === "admin" ? "bg-gradient-to-r from-indigo-500 to-purple-600 text-white" : ""}`}
                onClick={() => setLoginType("admin")}
              >
                <Shield className="h-4 w-4 mr-2" />
                Admin
              </Button>
              <Button
                type="button"
                variant={loginType === "user" ? "default" : "ghost"}
                className={`flex-1 ${loginType === "user" ? "bg-gradient-to-r from-indigo-500 to-purple-600 text-white" : ""}`}
                onClick={() => setLoginType("user")}
              >
                <Users className="h-4 w-4 mr-2" />
                Member
              </Button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="club">Club</Label>
                <Select 
                  value={credentials.club} 
                  onValueChange={(value) => setCredentials(prev => ({ ...prev, club: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select your club" />
                  </SelectTrigger>
                  <SelectContent>
                    {clubOptions.map((club) => (
                      <SelectItem key={club} value={club}>
                        {club}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder={loginType === "admin" ? "admin@club.com" : "member@club.com"}
                  value={credentials.email}
                  onChange={(e) => setCredentials(prev => ({ ...prev, email: e.target.value }))}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={credentials.password}
                    onChange={(e) => setCredentials(prev => ({ ...prev, password: e.target.value }))}
                    required
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4 text-muted-foreground" />
                    ) : (
                      <Eye className="h-4 w-4 text-muted-foreground" />
                    )}
                  </Button>
                </div>
              </div>

              <Button 
                type="submit" 
                className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white border-0" 
                disabled={isLoading}
              >
                {isLoading ? "Signing In..." : "Sign In"}
              </Button>
            </form>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">
                  Demo {loginType === "admin" ? "Admin" : "Member"} Accounts
                </span>
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-sm text-muted-foreground text-center">
                Try different {loginType === "admin" ? "administrator" : "member"} roles:
              </p>
              <div className="grid gap-2">
                {(loginType === "admin" ? adminAccounts : userAccounts).map((account, index) => {
                  const colors = loginType === "admin" 
                    ? [
                        'from-indigo-500 to-purple-600',
                        'from-emerald-500 to-cyan-600', 
                        'from-amber-500 to-orange-600',
                        'from-pink-500 to-rose-600'
                      ]
                    : [
                        'from-blue-500 to-indigo-600',
                        'from-green-500 to-emerald-600'
                      ];
                  const bgColors = loginType === "admin"
                    ? [
                        'hover:bg-indigo-50',
                        'hover:bg-emerald-50',
                        'hover:bg-amber-50', 
                        'hover:bg-pink-50'
                      ]
                    : [
                        'hover:bg-blue-50',
                        'hover:bg-green-50'
                      ];
                  
                  return (
                    <Button
                      key={account.id}
                      variant="outline"
                      size="sm"
                      className={`justify-between h-auto p-3 transition-all duration-200 ${bgColors[index % bgColors.length]} border-gray-200 hover:border-current/20`}
                      onClick={() => handleDemoLogin(account.id)}
                      disabled={isLoading}
                    >
                      <div className="flex items-center gap-2">
                        <div className={`w-6 h-6 bg-gradient-to-br ${colors[index % colors.length]} rounded-full flex items-center justify-center`}>
                          <span className="text-xs font-medium text-white">{account.avatar}</span>
                        </div>
                        <div className="text-left">
                          <div className="text-sm font-medium">{account.name}</div>
                          <div className="text-xs text-muted-foreground">{account.role}</div>
                        </div>
                      </div>
                      <Badge 
                        className={`text-xs bg-gradient-to-r ${colors[index % colors.length]} text-white border-0`}
                      >
                        {loginType === "admin" 
                          ? (account.permissions.includes("all") ? "Full Access" : `${account.permissions.length} modules`)
                          : account.role.split(' ')[0]
                        }
                      </Badge>
                    </Button>
                  );
                })}
              </div>
            </div>

            <div className="text-center space-y-2">
              <p className="text-xs text-muted-foreground">
                For demo purposes, use any email from the accounts above with any password
              </p>
              <div className="flex items-center justify-center gap-1 text-xs text-muted-foreground">
                <Users className="h-3 w-3" />
                <span>Secure club management system</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Right side - Club Image */}
      <div className="hidden lg:block lg:w-1/2 relative">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1616611213095-58abb651f70c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBjbHViJTIwaW50ZXJpb3IlMjBlbGVnYW50fGVufDF8fHx8MTc1OTQ5NTk0NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Luxury club interior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        </div>
        
        <div className="absolute bottom-8 left-8 right-8 text-white">
          <h2 className="text-3xl font-bold mb-4">
            {loginType === "admin" ? "Premium Club Management" : "Your Club Community"}
          </h2>
          <p className="text-lg opacity-90 mb-6">
            {loginType === "admin" 
              ? "Streamline your club operations with our comprehensive management system. Handle members, events, finances, and facilities all in one place."
              : "Connect with fellow members, discover exciting events, and make the most of your club membership. Your community awaits!"
            }
          </p>
          <div className="grid grid-cols-2 gap-4 text-sm">
            {loginType === "admin" ? (
              <>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span>Member Management</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span>Event Planning</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span>Financial Tracking</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span>Facility Booking</span>
                </div>
              </>
            ) : (
              <>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span>Browse Events</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span>Connect with Members</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span>Club Messages</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span>Manage Profile</span>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
