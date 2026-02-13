import { useState, useMemo, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { format, differenceInDays } from "date-fns";
import { CalendarIcon, ArrowLeft, CheckCircle } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { supabase, isAuthenticated } from "@/integrations/supabase/client";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { z } from "zod";

const ROOM_OPTIONS = [
  { id: "standard", price: 120 },
  { id: "deluxe", price: 220 },
  { id: "presidential", price: 450 },
];

const bookingSchema = z.object({
  fullName: z.string().trim().min(2).max(100),
  phone: z.string().regex(/^\+998\d{9}$/, "Phone must be +998XXXXXXXXX"),
  email: z.string().trim().email().max(255),
  agreeTerms: z.literal(true),
});

const BookingPage = () => {
  const { t } = useLanguage();
  const [params] = useSearchParams();
  const [isAuthChecked, setIsAuthChecked] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      const auth = await isAuthenticated();
      setIsLoggedIn(auth);
      setIsAuthChecked(true);
    };
    checkAuth();
  }, []);

  const initialRoom = params.get("room") || "standard";
  const initialCheckIn = params.get("checkIn") ? new Date(params.get("checkIn")!) : undefined;
  const initialCheckOut = params.get("checkOut") ? new Date(params.get("checkOut")!) : undefined;

  const [checkIn, setCheckIn] = useState<Date | undefined>(initialCheckIn);
  const [checkOut, setCheckOut] = useState<Date | undefined>(initialCheckOut);
  const [adults, setAdults] = useState(Number(params.get("adults")) || 2);
  const [children, setChildren] = useState(Number(params.get("children")) || 0);
  const [roomType, setRoomType] = useState(initialRoom);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("+998");
  const [email, setEmail] = useState("");
  const [specialRequests, setSpecialRequests] = useState("");
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [bookingResult, setBookingResult] = useState<{ id: string; total: number } | null>(null);

  const nights = checkIn && checkOut ? differenceInDays(checkOut, checkIn) : 0;
  const roomPrice = ROOM_OPTIONS.find((r) => r.id === roomType)?.price || 120;
  const totalPrice = nights * roomPrice;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Check authentication first
    if (!isLoggedIn) {
      setError("Please log in to make a booking");
      return;
    }

    const validation = bookingSchema.safeParse({ fullName, phone, email, agreeTerms });
    if (!validation.success) {
      setError(validation.error.errors[0].message);
      return;
    }
    if (!checkIn || !checkOut || nights <= 0) {
      setError("Please select valid dates.");
      return;
    }

    setLoading(true);
    try {
      const { data, error: dbError } = await supabase
        .from("bookings")
        .insert({
          full_name: fullName,
          phone,
          email,
          check_in: format(checkIn, "yyyy-MM-dd"),
          check_out: format(checkOut, "yyyy-MM-dd"),
          adults,
          children,
          room_type: roomType,
          total_price: totalPrice,
          special_requests: specialRequests || null,
          status: "new",
        })
        .select("id")
        .single();

      if (dbError || !data) throw dbError || new Error("No data returned");
      setBookingResult({ id: data.id, total: totalPrice });
    } catch (err: any) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const inputClasses =
    "w-full bg-transparent border border-border rounded-sm px-4 py-3 text-sm font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-accent transition-colors";
  const selectClasses =
    "w-full bg-transparent border border-border rounded-sm px-4 py-3 text-sm font-body text-foreground focus:outline-none focus:ring-1 focus:ring-accent appearance-none";

  if (bookingResult) {
    return (
      <>
        <Navbar />
        <main className="min-h-screen pt-32 pb-20 px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-lg mx-auto text-center glass-card rounded-lg p-10"
          >
            <CheckCircle size={64} className="text-accent mx-auto mb-6" />
            <h2 className="section-title mb-2">{t("bookingConfirmed")}</h2>
            <div className="gold-divider mb-6" />
            <div className="space-y-3 text-sm font-body text-muted-foreground">
              <p><span className="text-foreground font-medium">{t("bookingId")}:</span> {bookingResult.id.slice(0, 8).toUpperCase()}</p>
              <p><span className="text-foreground font-medium">{t("fullName")}:</span> {fullName}</p>
              <p><span className="text-foreground font-medium">{t("checkIn")}:</span> {checkIn && format(checkIn, "dd/MM/yyyy")}</p>
              <p><span className="text-foreground font-medium">{t("checkOut")}:</span> {checkOut && format(checkOut, "dd/MM/yyyy")}</p>
              <p><span className="text-foreground font-medium">{t("nights")}:</span> {nights}</p>
              <p><span className="text-foreground font-medium">{t("roomType")}:</span> {t(roomType === "standard" ? "standardRoom" : roomType === "deluxe" ? "deluxeSuite" : "presidentialSuite")}</p>
              <p className="text-lg font-display text-foreground mt-4">{t("totalPrice")}: ${bookingResult.total}</p>
            </div>
            <Link to="/" className="btn-primary-hotel rounded-sm inline-block mt-8">
              {t("backToHome")}
            </Link>
          </motion.div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-28 pb-20 px-4">
        <div className="max-w-2xl mx-auto">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground font-body mb-8 transition-colors">
            <ArrowLeft size={16} /> {t("backToHome")}
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card rounded-lg p-8 md:p-10"
          >
            <h2 className="section-title text-center mb-2">{t("bookNow")}</h2>
            <div className="gold-divider mb-8" />

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="text-xs font-body uppercase tracking-wider text-muted-foreground mb-1.5 block">{t("fullName")}</label>
                  <input type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} className={inputClasses} required />
                </div>
                <div>
                  <label className="text-xs font-body uppercase tracking-wider text-muted-foreground mb-1.5 block">{t("phone")}</label>
                  <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className={inputClasses} placeholder="+998901234567" required />
                </div>
              </div>

              <div>
                <label className="text-xs font-body uppercase tracking-wider text-muted-foreground mb-1.5 block">{t("email")}</label>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={inputClasses} required />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="text-xs font-body uppercase tracking-wider text-muted-foreground mb-1.5 block">{t("checkIn")}</label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <button type="button" className={cn(inputClasses, "flex items-center gap-2 text-left", !checkIn && "text-muted-foreground")}>
                        <CalendarIcon size={14} />
                        {checkIn ? format(checkIn, "dd/MM/yyyy") : t("selectDate")}
                      </button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar mode="single" selected={checkIn} onSelect={setCheckIn} disabled={(d) => d < new Date()} className="p-3 pointer-events-auto" />
                    </PopoverContent>
                  </Popover>
                </div>
                <div>
                  <label className="text-xs font-body uppercase tracking-wider text-muted-foreground mb-1.5 block">{t("checkOut")}</label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <button type="button" className={cn(inputClasses, "flex items-center gap-2 text-left", !checkOut && "text-muted-foreground")}>
                        <CalendarIcon size={14} />
                        {checkOut ? format(checkOut, "dd/MM/yyyy") : t("selectDate")}
                      </button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar mode="single" selected={checkOut} onSelect={setCheckOut} disabled={(d) => d <= (checkIn || new Date())} className="p-3 pointer-events-auto" />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div>
                  <label className="text-xs font-body uppercase tracking-wider text-muted-foreground mb-1.5 block">{t("adults")}</label>
                  <select value={adults} onChange={(e) => setAdults(Number(e.target.value))} className={selectClasses}>
                    {[1, 2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-body uppercase tracking-wider text-muted-foreground mb-1.5 block">{t("children")}</label>
                  <select value={children} onChange={(e) => setChildren(Number(e.target.value))} className={selectClasses}>
                    {[0, 1, 2, 3, 4].map((n) => <option key={n} value={n}>{n}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-body uppercase tracking-wider text-muted-foreground mb-1.5 block">{t("roomType")}</label>
                  <select value={roomType} onChange={(e) => setRoomType(e.target.value)} className={selectClasses}>
                    <option value="standard">{t("standardRoom")}</option>
                    <option value="deluxe">{t("deluxeSuite")}</option>
                    <option value="presidential">{t("presidentialSuite")}</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-body uppercase tracking-wider text-muted-foreground mb-1.5 block">{t("specialRequests")}</label>
                <textarea value={specialRequests} onChange={(e) => setSpecialRequests(e.target.value)} rows={3} className={inputClasses} />
              </div>

              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" checked={agreeTerms} onChange={(e) => setAgreeTerms(e.target.checked)} className="w-4 h-4 accent-accent" />
                <span className="text-sm font-body text-muted-foreground">{t("agreeTerms")}</span>
              </label>

              {nights > 0 && (
                <div className="bg-secondary/50 rounded-sm p-4 text-center">
                  <p className="text-sm text-muted-foreground font-body mb-1">{nights} {t("nights")} × ${roomPrice}</p>
                  <p className="font-display text-2xl">${totalPrice}</p>
                </div>
              )}

              {error && <p className="text-destructive text-sm font-body text-center">{error}</p>}

              <button
                type="submit"
                disabled={loading || !agreeTerms || !isAuthChecked}
                className="btn-primary-hotel rounded-sm w-full disabled:opacity-50 py-4"
              >
                {loading ? "..." : !isAuthChecked ? "Checking auth..." : !isLoggedIn ? "Login Required" : t("submitBooking")}
              </button>
            </form>
          </motion.div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default BookingPage;
