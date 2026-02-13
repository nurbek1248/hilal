import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useNavigate } from "react-router-dom";
import { format, differenceInDays } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { motion } from "framer-motion";

const ROOM_PRICES: Record<string, number> = {
  standard: 120,
  deluxe: 220,
  presidential: 450,
};

const BookingWidget = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [checkIn, setCheckIn] = useState<Date>();
  const [checkOut, setCheckOut] = useState<Date>();
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [rooms, setRooms] = useState(1);
  const [promoCode, setPromoCode] = useState("");

  const nights = checkIn && checkOut ? differenceInDays(checkOut, checkIn) : 0;

  const handleCheck = () => {
    if (!checkIn || !checkOut || nights <= 0) return;
    const params = new URLSearchParams({
      checkIn: checkIn.toISOString(),
      checkOut: checkOut.toISOString(),
      adults: String(adults),
      children: String(children),
      rooms: String(rooms),
      ...(promoCode && { promo: promoCode }),
    });
    navigate(`/booking?${params.toString()}`);
  };

  const selectClasses =
    "w-full bg-transparent border border-border rounded-sm px-3 py-2.5 text-sm font-body text-foreground focus:outline-none focus:ring-1 focus:ring-accent appearance-none";

  return (
    <section id="booking" className="relative -mt-20 z-20 px-4">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-5xl mx-auto"
      >
        <div className="glass-card rounded-lg p-8 md:p-10">
          <h2 className="section-title text-center mb-2">{t("checkAvailability")}</h2>
          <div className="gold-divider mb-8" />

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
            {/* Check-in */}
            <div className="space-y-1.5">
              <label className="text-xs font-body uppercase tracking-wider text-muted-foreground">{t("checkIn")}</label>
              <Popover>
                <PopoverTrigger asChild>
                  <button className={cn("w-full flex items-center gap-2 border border-border rounded-sm px-3 py-2.5 text-sm font-body text-left", !checkIn && "text-muted-foreground")}>
                    <CalendarIcon size={14} />
                    {checkIn ? format(checkIn, "dd/MM/yyyy") : t("selectDate")}
                  </button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={checkIn}
                    onSelect={setCheckIn}
                    disabled={(date) => date < new Date()}
                    className="p-3 pointer-events-auto"
                  />
                </PopoverContent>
              </Popover>
            </div>

            {/* Check-out */}
            <div className="space-y-1.5">
              <label className="text-xs font-body uppercase tracking-wider text-muted-foreground">{t("checkOut")}</label>
              <Popover>
                <PopoverTrigger asChild>
                  <button className={cn("w-full flex items-center gap-2 border border-border rounded-sm px-3 py-2.5 text-sm font-body text-left", !checkOut && "text-muted-foreground")}>
                    <CalendarIcon size={14} />
                    {checkOut ? format(checkOut, "dd/MM/yyyy") : t("selectDate")}
                  </button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={checkOut}
                    onSelect={setCheckOut}
                    disabled={(date) => date <= (checkIn || new Date())}
                    className="p-3 pointer-events-auto"
                  />
                </PopoverContent>
              </Popover>
            </div>

            {/* Adults */}
            <div className="space-y-1.5">
              <label className="text-xs font-body uppercase tracking-wider text-muted-foreground">{t("adults")}</label>
              <select value={adults} onChange={(e) => setAdults(Number(e.target.value))} className={selectClasses}>
                {[1, 2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n}</option>)}
              </select>
            </div>

            {/* Children */}
            <div className="space-y-1.5">
              <label className="text-xs font-body uppercase tracking-wider text-muted-foreground">{t("children")}</label>
              <select value={children} onChange={(e) => setChildren(Number(e.target.value))} className={selectClasses}>
                {[0, 1, 2, 3, 4].map((n) => <option key={n} value={n}>{n}</option>)}
              </select>
            </div>

            {/* Rooms */}
            <div className="space-y-1.5">
              <label className="text-xs font-body uppercase tracking-wider text-muted-foreground">{t("roomsLabel")}</label>
              <select value={rooms} onChange={(e) => setRooms(Number(e.target.value))} className={selectClasses}>
                {[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n}</option>)}
              </select>
            </div>

            {/* Promo Code */}
            <div className="space-y-1.5">
              <label className="text-xs font-body uppercase tracking-wider text-muted-foreground">{t("promoCode")}</label>
              <input
                type="text"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                placeholder="—"
                className="w-full bg-transparent border border-border rounded-sm px-3 py-2.5 text-sm font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-accent"
              />
            </div>
          </div>

          <div className="flex flex-col items-center gap-4">
            <button onClick={handleCheck} className="btn-primary-hotel rounded-sm w-full md:w-auto">
              {t("checkAvailability")}
            </button>
            {nights > 0 && (
              <p className="text-sm text-muted-foreground font-body">
                {nights} {t("nights")}
              </p>
            )}
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default BookingWidget;
