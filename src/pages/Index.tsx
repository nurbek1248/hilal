import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import BookingWidget from "@/components/BookingWidget";
import RoomsSection from "@/components/RoomsSection";
import AmenitiesSection from "@/components/AmenitiesSection";
import BookingSection from "@/components/BookingSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ChatBot from "@/components/ChatBot";
import Footer from "@/components/Footer";
import { useAuth } from "@/contexts/AuthContext";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { X } from "lucide-react";

const Index = () => {
  const { user } = useAuth();
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  // Load ProfilePage component dynamically
  const [ProfilePage, setProfilePage] = useState<any>(null);
  
  useEffect(() => {
    const loadProfilePage = async () => {
      const module = await import("./ProfilePage");
      setProfilePage(() => module.default);
    };
    loadProfilePage();
  }, []);

  return (
    <>
      <Navbar onProfileClick={() => setIsProfileOpen(true)} />
      <HeroSection />
      <BookingWidget />
      <RoomsSection />
      <AmenitiesSection />
      <BookingSection />
      <TestimonialsSection />
      <Footer />
      <ChatBot />
      
      {/* Profile Modal */}
      <AnimatePresence>
        {isProfileOpen && ProfilePage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4"
            onClick={() => setIsProfileOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-card rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto border border-border"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="p-6 border-b border-border flex justify-between items-center sticky top-0 bg-card z-10">
                <h2 className="text-2xl font-display font-bold text-foreground">Personal Cabinet</h2>
                <button
                  onClick={() => setIsProfileOpen(false)}
                  className="p-2 hover:bg-muted rounded-full transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              {/* Profile Content */}
              <div className="p-6">
                <ProfilePage />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Index;