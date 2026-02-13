import { useState, useRef } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { User, Settings, History, LogOut, Camera, Crown, Calendar } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const ProfilePage = () => {
  const { user, signOut, updateProfile } = useAuth();
  const navigate = useNavigate();
  const { t } = useLanguage();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [fullName, setFullName] = useState(user?.full_name || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  // Mock loyalty data
  const loyaltyData = {
    level: "Gold",
    points: 2450,
    tier: "Premium",
    benefits: [
      "15% chegirma",
      "Bepul Wi-Fi",
      "VIP xona xizmati",
      "Bepul breakfast"
    ]
  };

  // Mock booking history
  const bookingHistory = [
    {
      id: "BK001",
      room: "Deluxe Suite",
      checkIn: "2024-03-15",
      checkOut: "2024-03-18",
      status: "completed",
      price: 450
    },
    {
      id: "BK002",
      room: "Standard Room",
      checkIn: "2024-02-10",
      checkOut: "2024-02-12",
      status: "completed",
      price: 200
    }
  ];

  if (!user) {
    navigate("/auth", { state: { from: location } });
    return null;
  }

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const result = await updateProfile({ full_name: fullName, phone });
      
      if (result.error) {
        setError(result.error);
      } else {
        setSuccess(t("profile_updated_successfully"));
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Profile Header with Avatar */}
          <div className="mb-8 flex flex-col items-center md:flex-row md:items-start gap-6">
            <div className="relative">
              <Avatar className="h-24 w-24 md:h-32 md:w-32">
                <AvatarImage src={avatarUrl} alt={user.full_name || "User"} />
                <AvatarFallback className="text-2xl md:text-3xl bg-primary/10">
                  {(user.full_name || user.email)[0].toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <Button
                size="icon"
                variant="secondary"
                className="absolute bottom-0 right-0 rounded-full"
                onClick={() => fileInputRef.current?.click()}
              >
                <Camera className="h-4 w-4" />
              </Button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    const reader = new FileReader();
                    reader.onload = (e) => {
                      setAvatarUrl(e.target?.result as string);
                      setSuccess(t("avatar_updated"));
                    };
                    reader.readAsDataURL(file);
                  }
                }}
              />
            </div>
            
            <div className="text-center md:text-left flex-1">
              <h1 className="text-3xl font-bold mb-2">{t("my_account")}</h1>
              <p className="text-xl text-muted-foreground mb-2">
                {t("welcome")} {user.full_name || user.email}
              </p>
              
              {/* Loyalty Card */}
              <Card className="mt-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-white border-0 max-w-md">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Crown className="h-5 w-5" />
                        <span className="font-bold text-lg">{loyaltyData.level} Member</span>
                      </div>
                      <p className="text-sm opacity-90">{loyaltyData.points} points</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs opacity-80">Tier: {loyaltyData.tier}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          <Tabs defaultValue="profile" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="profile" className="flex items-center gap-2">
                <User className="h-4 w-4" />
                {t("profile")}
              </TabsTrigger>
              <TabsTrigger value="loyalty" className="flex items-center gap-2">
                <Crown className="h-4 w-4" />
                {t("loyalty_card")}
              </TabsTrigger>
              <TabsTrigger value="settings" className="flex items-center gap-2">
                <Settings className="h-4 w-4" />
                {t("settings")}
              </TabsTrigger>
              <TabsTrigger value="history" className="flex items-center gap-2">
                <History className="h-4 w-4" />
                {t("booking_history")}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="profile" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>{t("personal_information")}</CardTitle>
                  <CardDescription>
                    {t("update_your_profile_information")}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleUpdateProfile} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">{t("email")}</Label>
                      <Input
                        id="email"
                        type="email"
                        value={user.email}
                        disabled
                        className="bg-muted"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="fullName">{t("full_name")}</Label>
                      <Input
                        id="fullName"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder={t("enter_full_name")}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="phone">{t("phone")}</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={t("enter_phone")}
                      />
                    </div>

                    {error && (
                      <Alert variant="destructive">
                        <AlertDescription>{error}</AlertDescription>
                      </Alert>
                    )}

                    {success && (
                      <Alert>
                        <AlertDescription>{success}</AlertDescription>
                      </Alert>
                    )}

                    <Button type="submit" disabled={loading}>
                      {loading ? t("updating") : t("save_changes")}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="settings" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>{t("account_settings")}</CardTitle>
                  <CardDescription>
                    {t("manage_your_account_preferences")}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <h3 className="font-medium">{t("change_password")}</h3>
                      <p className="text-sm text-muted-foreground">
                        {t("update_your_password")}
                      </p>
                    </div>
                    <Button variant="outline">{t("change")}</Button>
                  </div>
                  
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <h3 className="font-medium">{t("notification_settings")}</h3>
                      <p className="text-sm text-muted-foreground">
                        {t("manage_email_notifications")}
                      </p>
                    </div>
                    <Button variant="outline">{t("configure")}</Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="loyalty" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Crown className="h-5 w-5 text-yellow-500" />
                    {t("loyalty_program")}
                  </CardTitle>
                  <CardDescription>
                    {t("track_your_loyalty_points_and_benefits")}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Card className="text-center">
                      <CardContent className="p-4">
                        <Crown className="h-8 w-8 mx-auto text-yellow-500 mb-2" />
                        <h3 className="font-bold text-lg">{loyaltyData.level}</h3>
                        <p className="text-sm text-muted-foreground">{t("membership_level")}</p>
                      </CardContent>
                    </Card>
                    <Card className="text-center">
                      <CardContent className="p-4">
                        <span className="text-2xl font-bold text-primary">{loyaltyData.points}</span>
                        <p className="text-sm text-muted-foreground">{t("points_balance")}</p>
                      </CardContent>
                    </Card>
                    <Card className="text-center">
                      <CardContent className="p-4">
                        <span className="text-lg font-bold">{loyaltyData.tier}</span>
                        <p className="text-sm text-muted-foreground">{t("current_tier")}</p>
                      </CardContent>
                    </Card>
                  </div>
                  
                  <div>
                    <h3 className="font-medium mb-3">{t("member_benefits")}</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {loyaltyData.benefits.map((benefit, index) => (
                        <div key={index} className="flex items-center gap-2 text-sm">
                          <div className="h-2 w-2 rounded-full bg-green-500"></div>
                          {benefit}
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="history" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="h-5 w-5" />
                    {t("booking_history")}
                  </CardTitle>
                  <CardDescription>
                    {t("view_your_past_and_current_bookings")}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {bookingHistory.length > 0 ? (
                    <div className="space-y-4">
                      {bookingHistory.map((booking) => (
                        <div key={booking.id} className="border rounded-lg p-4 hover:bg-muted/50 transition-colors">
                          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                            <div>
                              <h3 className="font-medium">{booking.room}</h3>
                              <p className="text-sm text-muted-foreground">
                                {booking.checkIn} - {booking.checkOut}
                              </p>
                              <span className={`inline-block mt-1 px-2 py-1 text-xs rounded-full ${
                                booking.status === 'completed' 
                                  ? 'bg-green-100 text-green-800' 
                                  : 'bg-blue-100 text-blue-800'
                              }`}>
                                {booking.status === 'completed' ? t('completed') : t('active')}
                              </span>
                            </div>
                            <div className="text-right">
                              <p className="font-bold">${booking.price}</p>
                              <p className="text-sm text-muted-foreground">{t('total')}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                      <div className="text-center pt-4">
                        <Button variant="outline" onClick={() => navigate("/booking")}>
                          {t("book_another_stay")}
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <History className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                      <h3 className="text-lg font-medium mb-2">{t("no_bookings_yet")}</h3>
                      <p className="text-muted-foreground mb-6">
                        {t("you_havent_made_any_bookings")}
                      </p>
                      <Button onClick={() => navigate("/booking")}>
                        {t("book_now")}
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          <div className="mt-8 flex justify-end">
            <Button 
              variant="outline" 
              onClick={handleSignOut}
              className="flex items-center gap-2"
            >
              <LogOut className="h-4 w-4" />
              {t("sign_out")}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;