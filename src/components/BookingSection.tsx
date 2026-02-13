import { motion } from 'framer-motion';
import { Calendar, Users, Bed, Clock } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const BookingSection = () => {
  const { lang, t } = useLanguage();

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <section className="py-20 bg-gradient-to-br from-background to-secondary/50">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <motion.h2 
            variants={itemVariants}
            className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4"
          >
            {t('bookingTitle')}
          </motion.h2>
          <motion.div 
            variants={itemVariants}
            className="w-24 h-0.5 bg-gradient-to-r from-accent to-yellow-500 mx-auto mb-6"
          />
          <motion.p 
            variants={itemVariants}
            className="text-xl text-muted-foreground max-w-2xl mx-auto"
          >
            {t('bookingSubtitle')}
          </motion.p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {/* Check-in Date */}
          <motion.div variants={itemVariants} className="glass-card rounded-2xl p-6 text-center border border-accent/20 hover:border-accent/40 transition-all duration-300 hover:scale-105">
            <Calendar className="w-12 h-12 text-accent mx-auto mb-4" />
            <h3 className="font-display text-lg font-semibold text-foreground mb-2">
              {lang === 'uz' ? 'Kelish sanasi' : lang === 'ru' ? 'Дата заезда' : 'Check-in'}
            </h3>
            <p className="text-muted-foreground text-sm">
              {lang === 'uz' ? 'Qachon kelmoqchisiz?' : lang === 'ru' ? 'Когда вы приедете?' : 'When are you arriving?'}
            </p>
          </motion.div>

          {/* Check-out Date */}
          <motion.div variants={itemVariants} className="glass-card rounded-2xl p-6 text-center border border-accent/20 hover:border-accent/40 transition-all duration-300 hover:scale-105">
            <Clock className="w-12 h-12 text-accent mx-auto mb-4" />
            <h3 className="font-display text-lg font-semibold text-foreground mb-2">
              {lang === 'uz' ? 'Ketish sanasi' : lang === 'ru' ? 'Дата выезда' : 'Check-out'}
            </h3>
            <p className="text-muted-foreground text-sm">
              {lang === 'uz' ? 'Qachon ketmoqchisiz?' : lang === 'ru' ? 'Когда вы уедете?' : 'When are you leaving?'}
            </p>
          </motion.div>

          {/* Guests */}
          <motion.div variants={itemVariants} className="glass-card rounded-2xl p-6 text-center border border-accent/20 hover:border-accent/40 transition-all duration-300 hover:scale-105">
            <Users className="w-12 h-12 text-accent mx-auto mb-4" />
            <h3 className="font-display text-lg font-semibold text-foreground mb-2">
              {lang === 'uz' ? 'Mehmonlar' : lang === 'ru' ? 'Гости' : 'Guests'}
            </h3>
            <p className="text-muted-foreground text-sm">
              {lang === 'uz' ? 'Nechta mehmon?' : lang === 'ru' ? 'Сколько гостей?' : 'How many guests?'}
            </p>
          </motion.div>

          {/* Room Type */}
          <motion.div variants={itemVariants} className="glass-card rounded-2xl p-6 text-center border border-accent/20 hover:border-accent/40 transition-all duration-300 hover:scale-105">
            <Bed className="w-12 h-12 text-accent mx-auto mb-4" />
            <h3 className="font-display text-lg font-semibold text-foreground mb-2">
              {lang === 'uz' ? 'Xona turi' : lang === 'ru' ? 'Тип номера' : 'Room Type'}
            </h3>
            <p className="text-muted-foreground text-sm">
              {lang === 'uz' ? 'Qaysi xona tanlaysiz?' : lang === 'ru' ? 'Какой номер выбрать?' : 'Which room do you prefer?'}
            </p>
          </motion.div>
        </motion.div>

        {/* CTA Button */}
        <motion.div
          variants={itemVariants}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(255, 217, 0, 0.3)" }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-accent to-yellow-500 text-black font-display font-bold text-lg px-12 py-4 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300"
          >
            {lang === 'uz' ? 'Hozir bron qilish' : lang === 'ru' ? 'Забронировать сейчас' : 'Book Now'}
          </motion.button>
          <p className="text-muted-foreground text-sm mt-4">
            {lang === 'uz' ? '24/7 xizmat | Eng yaxshi narx kafolati' : 
             lang === 'ru' ? '24/7 сервис | Гарантия лучших цен' : 
             '24/7 Service | Best Price Guarantee'}
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default BookingSection;