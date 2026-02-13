import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { Wifi, Car, Coffee, Snowflake, Eye, Tv, Shield, Crown } from "lucide-react";
import roomStandard from "@/assets/room-standard.jpg";
import roomDeluxe from "@/assets/room-deluxe.jpg";
import roomPresidential from "@/assets/room-presidential.jpg";
import { useState, memo, useEffect, useRef } from "react";
import Navbar from "@/components/Navbar";

const rooms = [
  {
    id: "standard-single",
    nameKey: "standardSingle",
    descKey: "standardSingleDesc",
    detailedDesc: {
      uz: "Zamonaviy mebel, Wi-Fi, konditsioner va barcha qulayliklar bilan jihozlangan 1 kishilik xona.",
      ru: "Современный одноместный номер с мебелью, Wi-Fi, кондиционером и всеми удобствами.",
      en: "Modern single room with furniture, Wi-Fi, air conditioning and all amenities."
    },
    price: 90,
    image: roomStandard,
    amenities: [Wifi, Coffee, Snowflake],
    size: "20 m²",
    capacity: "1 kishi"
  },
  {
    id: "standard-double",
    nameKey: "standardDouble",
    descKey: "standardDoubleDesc",
    detailedDesc: {
      uz: "Zamonaviy mebel, Wi-Fi, konditsioner va barcha qulayliklar bilan jihozlangan 2 kishilik xona.",
      ru: "Современный двухместный номер с мебелью, Wi-Fi, кондиционером и всеми удобствами.",
      en: "Modern double room with furniture, Wi-Fi, air conditioning and all amenities."
    },
    price: 120,
    image: roomStandard,
    amenities: [Wifi, Coffee, Snowflake],
    size: "25 m²",
    capacity: "2 kishi"
  },
  {
    id: "standard-twin",
    nameKey: "standardTwin",
    descKey: "standardTwinDesc",
    detailedDesc: {
      uz: "Ikki alohida karavot, Wi-Fi, TV va barcha zamonaviy qulayliklar bilan jihozlangan xona.",
      ru: "Две отдельные кровати, Wi-Fi, ТВ и все современные удобства.",
      en: "Two separate beds, Wi-Fi, TV and all modern amenities included."
    },
    price: 130,
    image: roomStandard,
    amenities: [Wifi, Tv, Coffee],
    size: "28 m²",
    capacity: "2 kishi"
  },
  {
    id: "deluxe-single",
    nameKey: "deluxeSingle",
    descKey: "deluxeSingleDesc",
    detailedDesc: {
      uz: "Keng yotoqxona, ish stoli, mini-bar bilan jihozlangan luxury single xona.",
      ru: "Просторная спальня, рабочий стол, мини-бар в роскошном одноместном номере.",
      en: "Spacious bedroom, work desk, minibar in luxury single room."
    },
    price: 180,
    image: roomDeluxe,
    amenities: [Wifi, Coffee, Snowflake, Car],
    size: "35 m²",
    capacity: "1 kishi"
  },
  {
    id: "deluxe-double",
    nameKey: "deluxeDouble",
    descKey: "deluxeDoubleDesc",
    detailedDesc: {
      uz: "Keng salon, yotoqxona, ish stoli, mini-kuxnya bilan jihozlangan luxury double suit.",
      ru: "Просторный люкс с гостиной, спальней, рабочим столом, мини-кухней.",
      en: "Spacious suite with living room, bedroom, work desk, mini-kitchen."
    },
    price: 220,
    image: roomDeluxe,
    amenities: [Wifi, Coffee, Snowflake, Car, Tv],
    size: "45 m²",
    capacity: "2 kishi"
  },
  {
    id: "deluxe-family",
    nameKey: "deluxeFamily",
    descKey: "deluxeFamilyDesc",
    detailedDesc: {
      uz: "3 kishilik oila uchun mo'ljallangan luxury xona. 2 yotoqxona, keng salon.",
      ru: "Роскошный номер для семьи из 3 человек. 2 спальни, просторная гостиная.",
      en: "Luxury room for family of 3. 2 bedrooms, spacious living room."
    },
    price: 280,
    image: roomDeluxe,
    amenities: [Wifi, Coffee, Snowflake, Car, Tv],
    size: "60 m²",
    capacity: "3 kishi"
  },
  {
    id: "presidential-standard",
    nameKey: "presidentialStandard",
    descKey: "presidentialStandardDesc",
    detailedDesc: {
      uz: "Prezident darajasidagi luks xona. Shahar manzarasi, xavfsizlik tizimi.",
      ru: "Президентский люкс высшего класса. Вид на город, система безопасности.",
      en: "Presidential luxury suite. City view, security system included."
    },
    price: 350,
    image: roomPresidential,
    amenities: [Wifi, Coffee, Snowflake, Car, Tv, Shield],
    size: "70 m²",
    capacity: "2 kishi"
  },
  {
    id: "presidential-deluxe",
    nameKey: "presidentialDeluxe",
    descKey: "presidentialDeluxeDesc",
    detailedDesc: {
      uz: "Eng yuqori darajadagi prezident suit. 2 xonalik, 24/7 xizmat, premium qulayliklar.",
      ru: "Высший класс президентского люкса. Двухкомнатный, 24/7 сервис, премиум удобства.",
      en: "Highest level presidential suite. Two-room, 24/7 service, premium amenities."
    },
    price: 450,
    image: roomPresidential,
    amenities: [Wifi, Coffee, Snowflake, Car, Tv, Shield],
    size: "85 m²",
    capacity: "4 kishi"
  },
  {
    id: "presidential-royal",
    nameKey: "presidentialRoyal",
    descKey: "presidentialRoyalDesc",
    detailedDesc: {
      uz: "Qirol darajasidagi mutlaq luks. 3 xonalik, shaxsiy xizmat, eksklyuziv qulayliklar.",
      ru: "Абсолютная роскошь королевского уровня. Трехкомнатный, персональный сервис, эксклюзивные удобства.",
      en: "Royal level absolute luxury. Three-room, personal service, exclusive amenities."
    },
    price: 650,
    image: roomPresidential,
    amenities: [Wifi, Coffee, Snowflake, Car, Tv, Shield, Crown],
    size: "120 m²",
    capacity: "6 kishi"
  }
];

const RoomsSection = () => {
  const { t, lang } = useLanguage();
  const [selectedRoom, setSelectedRoom] = useState<typeof rooms[0] | null>(null);
  const [scrollPosition, setScrollPosition] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);
  
  const closeModal = () => setSelectedRoom(null);

  // Auto-scroll carousel
  useEffect(() => {
    if (isHovering) return; // Stop when hovering
    
    const interval = setInterval(() => {
      setScrollPosition(prev => {
        if (carouselRef.current) {
          const maxScroll = carouselRef.current.scrollWidth - carouselRef.current.clientWidth;
          const newPosition = prev + 1; // Faster movement
          return newPosition > maxScroll ? 0 : newPosition;
        }
        return prev;
      });
    }, 60); // Faster interval - more dynamic movement
    
    return () => clearInterval(interval);
  }, [isHovering]);
  
  // Apply scroll position
  useEffect(() => {
    if (carouselRef.current && !isHovering) {
      carouselRef.current.scrollLeft = scrollPosition;
    }
  }, [scrollPosition, isHovering]);

  return (
    <>
      <section id="rooms" className="py-24 px-4">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="section-title mb-3">{t("ourRooms")}</h2>
            <div className="gold-divider" />
          </motion.div>

          {/* Room Carousel */}
          <div 
            className="relative overflow-hidden rounded-2xl bg-card/20 backdrop-blur-xl p-8 border border-border/30"
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
          >
            <div 
              ref={carouselRef}
              className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide" 
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {/* Duplicate rooms for infinite scroll effect */}
              {[...rooms, ...rooms].map((room, i) => (
                <motion.div
                  key={`${room.id}-${Math.floor(i/rooms.length)}`}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ 
                    duration: 1.2, 
                    delay: (i % rooms.length) * 0.15,
                    ease: "easeInOut"
                  }}
                  className="flex-shrink-0 w-80 group room-card glass-card rounded-xl overflow-hidden border border-border/30 hover:border-accent/50 hover:shadow-2xl hover:shadow-accent/20 transition-all duration-500 bg-blue-900/20 backdrop-blur-xl"
                >
                  <div className="relative overflow-hidden h-48">
                    <img
                      src={room.image}
                      alt={t(room.nameKey)}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-lg mb-2">{t(room.nameKey)}</h3>
                    <p className="text-xs text-muted-foreground font-body mb-3 line-clamp-2">
                      {t(room.descKey)}
                    </p>
                    <div className="flex items-center gap-2 mb-4">
                      {room.amenities.slice(0, 3).map((Icon, idx) => (
                        <Icon key={idx} size={14} className="text-accent" />
                      ))}
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="font-display text-xl">${room.price}</span>
                        <span className="text-xs text-muted-foreground ml-1">/ {t("perNight")}</span>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => setSelectedRoom(room)}
                          className="btn-primary-hotel rounded-sm text-xs px-3 py-1.5 flex items-center gap-1"
                        >
                          <Eye size={12} />
                          {t("viewRoom")}
                        </button>
                        <a
                          href={`/booking?room=${room.id}`}
                          className="btn-primary-hotel rounded-sm text-xs px-3 py-1.5"
                        >
                          {t("bookRoom")}
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Room Detail Modal - Full Screen with Header */}
      {selectedRoom && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 overflow-y-auto">
          <div className="min-h-screen">
            {/* Header remains visible at top */}
            <div className="sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
              <Navbar />
            </div>
            
            {/* Main Content - Full Screen */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="max-w-7xl mx-auto px-4 py-6"
            >
              {/* Back Button - Clearly Below Header */}
              <div className="mb-6 pt-4 sticky top-20 z-40">
                <button 
                  onClick={closeModal}
                  className="flex items-center gap-2 p-3 bg-card/90 backdrop-blur-lg rounded-full hover:bg-card transition-all duration-300 shadow-xl hover:shadow-2xl border border-border"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                  <span className="font-medium">Ortga</span>
                </button>
              </div>
              
              {/* Room Detail - Full Width */}
              <div className="bg-card/90 backdrop-blur-xl rounded-3xl p-10 mb-12 border border-border/50 shadow-2xl">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                  <div>
                    <img 
                      src={selectedRoom.image} 
                      alt={t(selectedRoom.nameKey)}
                      className="w-full h-96 object-cover rounded-2xl shadow-2xl"
                    />
                  </div>
                  <div>
                    <h2 className="text-4xl font-display font-bold mb-6">{t(selectedRoom.nameKey)}</h2>
                    
                    {/* Room Details */}
                    <div className="grid grid-cols-2 gap-4 mb-8">
                      <div className="bg-card/50 p-4 rounded-xl border border-border">
                        <span className="text-sm text-muted-foreground">Hajmi</span>
                        <p className="font-semibold">{selectedRoom.size}</p>
                      </div>
                      <div className="bg-card/50 p-4 rounded-xl border border-border">
                        <span className="text-sm text-muted-foreground">Sig'imi</span>
                        <p className="font-semibold">{selectedRoom.capacity}</p>
                      </div>
                    </div>
                    
                    {/* Detailed Description */}
                    <div className="mb-8">
                      <h3 className="font-display text-xl mb-3">Batafsil tavsif:</h3>
                      <p className="text-muted-foreground text-lg leading-relaxed">
                        {selectedRoom.detailedDesc[lang]}
                      </p>
                    </div>
                    
                    {/* Amenities */}
                    <div className="space-y-6 mb-8">
                      <h3 className="font-display text-xl">Qulayliklar:</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {selectedRoom.amenities.map((Icon, idx) => (
                          <div key={idx} className="flex items-center gap-3 p-4 bg-card/50 rounded-xl border border-border hover:bg-card/70 transition-colors">
                            <Icon className="w-6 h-6 text-accent" />
                            <span className="text-base">Amenity {idx + 1}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    {/* Price and Booking */}
                    <div className="flex items-center justify-between pt-8 border-t border-border">
                      <div>
                        <span className="font-display text-5xl">${selectedRoom.price}</span>
                        <span className="text-muted-foreground ml-4 text-xl">/ {t("perNight")}</span>
                      </div>
                      <a 
                        href={`/booking?room=${selectedRoom.id}`}
                        className="btn-primary-hotel px-10 py-5 text-xl"
                      >
                        {t("bookNow")}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Recommended Rooms Section */}
              <div className="bg-card/90 backdrop-blur-xl rounded-3xl p-10 border border-border/50 shadow-2xl">
                <h3 className="text-3xl font-display font-bold mb-10 text-center">Tavsiya etilgan boshqa xonalar</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {rooms
                    .filter(room => room.id !== selectedRoom.id)
                    .map((room) => (
                      <div 
                        key={room.id}
                        className="group bg-card/70 backdrop-blur-lg rounded-2xl p-6 border border-border hover:border-accent/50 transition-all duration-500 hover:shadow-xl hover:-translate-y-2"
                      >
                        <img 
                          src={room.image} 
                          alt={t(room.nameKey)}
                          className="w-full h-48 object-cover rounded-xl mb-4 group-hover:scale-105 transition-transform duration-500"
                        />
                        <h4 className="font-display font-bold text-lg mb-2">{t(room.nameKey)}</h4>
                        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{t(room.descKey)}</p>
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <span className="font-display text-2xl">${room.price}</span>
                            <span className="text-sm text-muted-foreground ml-1">/ kecha</span>
                          </div>
                          <span className="text-sm bg-accent/10 text-accent px-2 py-1 rounded">{room.capacity}</span>
                        </div>
                        <button
                          onClick={() => setSelectedRoom(room)}
                          className="w-full btn-primary-hotel py-3 text-sm"
                        >
                          Batafsil ko'rish
                        </button>
                      </div>
                    ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </>
  );
};

export default memo(RoomsSection);