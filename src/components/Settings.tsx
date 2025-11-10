import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Switch } from "./ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Separator } from "./ui/separator";
import { Badge } from "./ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Settings2, Bell, Shield, CreditCard, Upload } from "lucide-react";
import { toast } from "sonner@2.0.3";

export function Settings() {
  const [clubInfo, setClubInfo] = useState(() => {
    const stored = localStorage.getItem('club_info');
    if (stored) {
      return JSON.parse(stored);
    }
    return {
      name: "Elite Social Club",
      type: "Social & Networking",
      description: "A premier social club dedicated to fostering meaningful connections and enriching experiences for our members.",
      address: "123 Main Street, Downtown",
      phone: "+1 (555) 123-4567",
      email: "contact@elitesocialclub.com",
      website: "www.elitesocialclub.com",
    };
  });

  const [membershipSettings, setMembershipSettings] = useState(() => {
    const stored = localStorage.getItem('membership_settings');
    if (stored) {
      return JSON.parse(stored);
    }
    return {
      allowRegistration: true,
      requireApproval: true,
    };
  });

  const [membershipTiers, setMembershipTiers] = useState(() => {
    const stored = localStorage.getItem('membership_tiers');
    if (stored) {
      return JSON.parse(stored);
    }
    return [
      { id: 1, name: "Standard Membership", price: 50, status: "Active" },
      { id: 2, name: "Premium Membership", price: 100, status: "Active" },
    ];
  });

  const [notifications, setNotifications] = useState(() => {
    const stored = localStorage.getItem('notification_settings');
    if (stored) {
      return JSON.parse(stored);
    }
    return {
      email: true,
      newMembers: true,
      eventReminders: true,
      weeklyReports: false,
      marketing: false,
    };
  });

  const [security, setSecurity] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
    twoFactorEnabled: false,
  });

  // Save all settings to localStorage
  useEffect(() => {
    localStorage.setItem('club_info', JSON.stringify(clubInfo));
  }, [clubInfo]);

  useEffect(() => {
    localStorage.setItem('membership_settings', JSON.stringify(membershipSettings));
  }, [membershipSettings]);

  useEffect(() => {
    localStorage.setItem('membership_tiers', JSON.stringify(membershipTiers));
  }, [membershipTiers]);

  useEffect(() => {
    localStorage.setItem('notification_settings', JSON.stringify(notifications));
  }, [notifications]);

  const [editingTier, setEditingTier] = useState<any>(null);
  const [isTierDialogOpen, setIsTierDialogOpen] = useState(false);

  const handleSaveClubInfo = () => {
    toast.success("Club information updated successfully!");
  };

  const handleChangeLogo = () => {
    toast.success("Logo upload feature would open file picker here");
  };

  const handleSaveMembershipSettings = () => {
    toast.success("Membership settings updated successfully!");
  };

  const handleEditTier = (tier: any) => {
    setEditingTier({...tier});
    setIsTierDialogOpen(true);
  };

  const handleSaveTier = () => {
    if (!editingTier) return;

    if (editingTier.id <= membershipTiers.length) {
      // Edit existing tier
      setMembershipTiers(membershipTiers.map(t => 
        t.id === editingTier.id ? editingTier : t
      ));
      toast.success("Membership tier updated successfully!");
    } else {
      // Add new tier
      setMembershipTiers([...membershipTiers, editingTier]);
      toast.success("New membership tier created successfully!");
    }
    
    setIsTierDialogOpen(false);
    setEditingTier(null);
  };

  const handleSaveNotifications = () => {
    toast.success("Notification preferences updated successfully!");
  };

  const handleUpdatePassword = () => {
    if (!security.currentPassword || !security.newPassword || !security.confirmPassword) {
      toast.error("Please fill in all password fields");
      return;
    }

    if (security.newPassword !== security.confirmPassword) {
      toast.error("New passwords do not match");
      return;
    }

    if (security.newPassword.length < 8) {
      toast.error("Password must be at least 8 characters long");
      return;
    }

    toast.success("Password updated successfully!");
    setSecurity({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
      twoFactorEnabled: security.twoFactorEnabled,
    });
  };

  const handleToggle2FA = (enabled: boolean) => {
    setSecurity({...security, twoFactorEnabled: enabled});
    toast.success(enabled ? "Two-factor authentication enabled!" : "Two-factor authentication disabled!");
  };

  return (
    <div className="space-y-6">
      <div>
        <h1>Settings</h1>
        <p className="text-muted-foreground">
          Manage your club settings and preferences
        </p>
      </div>

      <Tabs defaultValue="general" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="billing">Billing</TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Club Information</CardTitle>
              <CardDescription>
                Basic information about your social club
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center gap-6">
                <div className="relative">
                  <div className="w-20 h-20 rounded-lg overflow-hidden bg-muted">
                    <ImageWithFallback
                      src="https://images.unsplash.com/photo-1555069855-e580a9adbf43?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZW9wbGUlMjBzb2NpYWxpemluZyUyMGNsdWIlMjBtZWV0aW5nfGVufDF8fHx8MTc1OTQyOTgzN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                      alt="Club logo"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <Button size="sm" variant="outline" className="absolute -bottom-2 -right-2" onClick={handleChangeLogo}>
                    <Upload className="h-3 w-3" />
                  </Button>
                </div>
                <div className="space-y-2">
                  <h3>Club Logo</h3>
                  <p className="text-sm text-muted-foreground">
                    Upload your club's logo. Recommended size is 400x400px.
                  </p>
                </div>
              </div>

              <div className="grid gap-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="clubName">Club Name</Label>
                    <Input
                      id="clubName"
                      value={clubInfo.name}
                      onChange={(e) => setClubInfo({...clubInfo, name: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="clubType">Club Type</Label>
                    <Input
                      id="clubType"
                      value={clubInfo.type}
                      onChange={(e) => setClubInfo({...clubInfo, type: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={clubInfo.description}
                    onChange={(e) => setClubInfo({...clubInfo, description: e.target.value})}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="address">Address</Label>
                    <Input
                      id="address"
                      value={clubInfo.address}
                      onChange={(e) => setClubInfo({...clubInfo, address: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      value={clubInfo.phone}
                      onChange={(e) => setClubInfo({...clubInfo, phone: e.target.value})}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={clubInfo.email}
                      onChange={(e) => setClubInfo({...clubInfo, email: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="website">Website</Label>
                    <Input
                      id="website"
                      value={clubInfo.website}
                      onChange={(e) => setClubInfo({...clubInfo, website: e.target.value})}
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <Button onClick={handleSaveClubInfo}>Save Changes</Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Membership Settings</CardTitle>
              <CardDescription>
                Configure membership options and pricing
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Allow New Member Registration</Label>
                    <p className="text-sm text-muted-foreground">
                      Enable public registration for new members
                    </p>
                  </div>
                  <Switch 
                    checked={membershipSettings.allowRegistration}
                    onCheckedChange={(checked) => setMembershipSettings({...membershipSettings, allowRegistration: checked})}
                  />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Require Admin Approval</Label>
                    <p className="text-sm text-muted-foreground">
                      New members need admin approval before activation
                    </p>
                  </div>
                  <Switch 
                    checked={membershipSettings.requireApproval}
                    onCheckedChange={(checked) => setMembershipSettings({...membershipSettings, requireApproval: checked})}
                  />
                </div>

                <Separator />

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label>Membership Tiers</Label>
                    <Button variant="outline" size="sm" onClick={() => {
                      setEditingTier({
                        id: membershipTiers.length + 1,
                        name: "",
                        price: 0,
                        status: "Active",
                      });
                      setIsTierDialogOpen(true);
                    }}>
                      Add Tier
                    </Button>
                  </div>
                  <div className="space-y-2">
                    {membershipTiers.map((tier) => (
                      <div key={tier.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <div className="flex items-center gap-2">
                            <span>{tier.name}</span>
                            <Badge variant={tier.status === "Active" ? "default" : "secondary"}>{tier.status}</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">${tier.price}/month</p>
                        </div>
                        <Button variant="outline" size="sm" onClick={() => handleEditTier(tier)}>Edit</Button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button onClick={handleSaveMembershipSettings}>Save Membership Settings</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Notification Preferences
              </CardTitle>
              <CardDescription>
                Configure how you want to receive notifications
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Email Notifications</Label>
                    <p className="text-sm text-muted-foreground">
                      Receive notifications via email
                    </p>
                  </div>
                  <Switch 
                    checked={notifications.email}
                    onCheckedChange={(checked) => setNotifications({...notifications, email: checked})}
                  />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>New Member Alerts</Label>
                    <p className="text-sm text-muted-foreground">
                      Get notified when new members join
                    </p>
                  </div>
                  <Switch 
                    checked={notifications.newMembers}
                    onCheckedChange={(checked) => setNotifications({...notifications, newMembers: checked})}
                  />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Event Reminders</Label>
                    <p className="text-sm text-muted-foreground">
                      Send reminders before events
                    </p>
                  </div>
                  <Switch 
                    checked={notifications.eventReminders}
                    onCheckedChange={(checked) => setNotifications({...notifications, eventReminders: checked})}
                  />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Weekly Reports</Label>
                    <p className="text-sm text-muted-foreground">
                      Receive weekly activity summaries
                    </p>
                  </div>
                  <Switch 
                    checked={notifications.weeklyReports}
                    onCheckedChange={(checked) => setNotifications({...notifications, weeklyReports: checked})}
                  />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Marketing Emails</Label>
                    <p className="text-sm text-muted-foreground">
                      Receive promotional content and updates
                    </p>
                  </div>
                  <Switch 
                    checked={notifications.marketing}
                    onCheckedChange={(checked) => setNotifications({...notifications, marketing: checked})}
                  />
                </div>
              </div>

              <div className="flex justify-end">
                <Button onClick={handleSaveNotifications}>Save Notification Preferences</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Security Settings
              </CardTitle>
              <CardDescription>
                Manage your account security and privacy
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="currentPassword">Current Password</Label>
                  <Input
                    id="currentPassword"
                    type="password"
                    placeholder="Enter current password"
                    value={security.currentPassword}
                    onChange={(e) => setSecurity({...security, currentPassword: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="newPassword">New Password</Label>
                  <Input
                    id="newPassword"
                    type="password"
                    placeholder="Enter new password"
                    value={security.newPassword}
                    onChange={(e) => setSecurity({...security, newPassword: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirm New Password</Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    placeholder="Confirm new password"
                    value={security.confirmPassword}
                    onChange={(e) => setSecurity({...security, confirmPassword: e.target.value})}
                  />
                </div>

                <Button onClick={handleUpdatePassword}>Update Password</Button>
              </div>

              <Separator />

              <div className="space-y-4">
                <h3>Two-Factor Authentication</h3>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Enable 2FA</Label>
                    <p className="text-sm text-muted-foreground">
                      Add an extra layer of security to your account
                    </p>
                  </div>
                  <Switch 
                    checked={security.twoFactorEnabled}
                    onCheckedChange={handleToggle2FA}
                  />
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h3>Login Sessions</h3>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p>Current Session</p>
                      <p className="text-sm text-muted-foreground">Desktop • Chrome • New York, NY</p>
                    </div>
                    <Badge variant="default">Active</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p>Mobile Session</p>
                      <p className="text-sm text-muted-foreground">Mobile • Safari • Los Angeles, CA</p>
                    </div>
                    <Button variant="outline" size="sm" onClick={() => toast.success("Session revoked successfully!")}>Revoke</Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="billing" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5" />
                Billing & Subscription
              </CardTitle>
              <CardDescription>
                Manage your subscription and payment methods
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="p-4 border rounded-lg bg-muted/50">
                <div className="flex items-center justify-between mb-3">
                  <h3>Current Plan</h3>
                  <Badge variant="default">Premium</Badge>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  Your premium subscription includes unlimited members, advanced analytics, and priority support.
                </p>
                <div className="flex items-center justify-between">
                  <span>$29.99/month</span>
                  <Button variant="outline" size="sm" onClick={() => toast.success("Plan change modal would open here")}>Change Plan</Button>
                </div>
              </div>

              <div className="space-y-4">
                <h3>Payment Methods</h3>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-6 bg-blue-600 rounded flex items-center justify-center text-white text-xs">
                        VISA
                      </div>
                      <div>
                        <p>•••• •••• •••• 4242</p>
                        <p className="text-sm text-muted-foreground">Expires 12/25</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary">Default</Badge>
                      <Button variant="outline" size="sm" onClick={() => toast.success("Edit payment method modal would open here")}>Edit</Button>
                    </div>
                  </div>
                </div>
                <Button variant="outline" size="sm" onClick={() => toast.success("Add payment method modal would open here")}>
                  Add Payment Method
                </Button>
              </div>

              <Separator />

              <div className="space-y-4">
                <h3>Billing History</h3>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p>October 2024</p>
                      <p className="text-sm text-muted-foreground">Premium Plan</p>
                    </div>
                    <div className="text-right">
                      <p>$29.99</p>
                      <Button variant="ghost" size="sm" onClick={() => toast.success("Downloading invoice...")}>Download</Button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p>September 2024</p>
                      <p className="text-sm text-muted-foreground">Premium Plan</p>
                    </div>
                    <div className="text-right">
                      <p>$29.99</p>
                      <Button variant="ghost" size="sm" onClick={() => toast.success("Downloading invoice...")}>Download</Button>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Edit Membership Tier Dialog */}
      <Dialog open={isTierDialogOpen} onOpenChange={setIsTierDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingTier?.id && editingTier.id <= membershipTiers.length ? "Edit" : "Add"} Membership Tier</DialogTitle>
            <DialogDescription>
              {editingTier?.id && editingTier.id <= membershipTiers.length ? "Update" : "Create a new"} membership tier details.
            </DialogDescription>
          </DialogHeader>
          {editingTier && (
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="tier-name">Tier Name</Label>
                <Input
                  id="tier-name"
                  value={editingTier.name}
                  onChange={(e) => setEditingTier({...editingTier, name: e.target.value})}
                  placeholder="e.g., Gold Membership"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="tier-price">Monthly Price ($)</Label>
                <Input
                  id="tier-price"
                  type="number"
                  value={editingTier.price}
                  onChange={(e) => setEditingTier({...editingTier, price: parseFloat(e.target.value) || 0})}
                  placeholder="0.00"
                />
              </div>
            </div>
          )}
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => {
              setIsTierDialogOpen(false);
              setEditingTier(null);
            }}>Cancel</Button>
            <Button onClick={handleSaveTier}>Save Tier</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
