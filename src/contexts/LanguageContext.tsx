import React, { createContext, useContext, useState, useCallback } from "react";

export type Lang = "uz" | "ru" | "en";

type Translations = Record<string, Record<Lang, string>>;

const translations: Translations = {
  // Navbar
  about: { uz: "Biz haqimizda", ru: "О нас", en: "About" },
  rooms: { uz: "Xonalar", ru: "Номера", en: "Rooms" },
  contact: { uz: "Aloqa", ru: "Контакты", en: "Contact" },
  // Hero
  heroTitle: { uz: "HILOL HOTEL TASHKENT", ru: "HILOL HOTEL TASHKENT", en: "HILOL HOTEL TASHKENT" },
  heroSub: {
    uz: "O'zbekistondagi eng mehmondo'st va biznes mehmonxona.",
    ru: "Самый гостеприимный и бизнес-отель в Узбекистане.",
    en: "Most hospitable and business hotel in Uzbekistan.",
  },
  bookNow: { uz: "Bron qilish", ru: "Забронировать", en: "Book Now" },
  viewRooms: { uz: "Xonalarni ko'rish", ru: "Смотреть номера", en: "View Rooms" },
  // Booking
  checkAvailability: { uz: "Mavjudligini tekshirish", ru: "Проверить наличие", en: "Check Availability" },
  checkIn: { uz: "Kelish sanasi", ru: "Дата заезда", en: "Check-in" },
  checkOut: { uz: "Ketish sanasi", ru: "Дата выезда", en: "Check-out" },
  adults: { uz: "Kattalar", ru: "Взрослые", en: "Adults" },
  children: { uz: "Bolalar", ru: "Дети", en: "Children" },
  roomsLabel: { uz: "Xonalar", ru: "Номера", en: "Rooms" },
  promoCode: { uz: "Promo kod", ru: "Промокод", en: "Promo Code" },
  // Booking Section
  bookingTitle: { uz: "Jahon darajasidagi qulayliklar", ru: "Мирового класса удобства", en: "World-class amenities" },
  bookingSubtitle: { uz: "Har bir tafsilot mukammal dam olish uchun", ru: "Каждая деталь для идеального отдыха", en: "Every detail for perfect relaxation" },
  // Rooms
  ourRooms: { uz: "Bizning xonalar", ru: "Наши номера", en: "Our Rooms" },
  perNight: { uz: "kecha uchun", ru: "за ночь", en: "per night" },
  bookRoom: { uz: "Bron qilish", ru: "Забронировать", en: "Book" },
  // Room names
  standardRoom: { uz: "Standart xona", ru: "Стандартный номер", en: "Standard Room" },
  deluxeSuite: { uz: "Deluxe lyuks", ru: "Люкс Делюкс", en: "Deluxe Suite" },
  presidentialSuite: { uz: "Prezident lyuks", ru: "Президентский люкс", en: "Presidential Suite" },
  // Room descriptions
  standardDesc: {
    uz: "Zamonaviy dizayn va barcha qulayliklarga ega qulay xona.",
    ru: "Комфортный номер с современным дизайном и всеми удобствами.",
    en: "Comfortable room with modern design and all amenities.",
  },
  deluxeDesc: {
    uz: "Keng yashash maydoni va shahar manzarasi bilan hashamatli lyuks.",
    ru: "Просторный люкс с панорамным видом на город.",
    en: "Spacious suite with panoramic city views and luxury furnishings.",
  },
  presidentialDesc: {
    uz: "Eng yuqori darajadagi xizmat va eksklyuziv qulayliklar.",
    ru: "Высочайший уровень обслуживания и эксклюзивные удобства.",
    en: "The highest level of service and exclusive amenities.",
  },
  // Booking form
  fullName: { uz: "To'liq ism", ru: "Полное имя", en: "Full Name" },
  phone: { uz: "Telefon", ru: "Телефон", en: "Phone" },
  email: { uz: "Email", ru: "Email", en: "Email" },
  roomType: { uz: "Xona turi", ru: "Тип номера", en: "Room Type" },
  specialRequests: { uz: "Maxsus so'rovlar", ru: "Особые пожелания", en: "Special Requests" },
  agreeTerms: { uz: "Shartlarga roziman", ru: "Согласен с условиями", en: "I agree to the terms" },
  submitBooking: { uz: "Bron qilish", ru: "Забронировать", en: "Submit Booking" },
  bookingConfirmed: { uz: "Bron tasdiqlandi!", ru: "Бронирование подтверждено!", en: "Booking Confirmed!" },
  bookingId: { uz: "Bron raqami", ru: "Номер бронирования", en: "Booking ID" },
  nights: { uz: "kecha", ru: "ночей", en: "nights" },
  totalPrice: { uz: "Jami narx", ru: "Общая стоимость", en: "Total Price" },
  // Footer
  footerAddress: {
    uz: "Toshkent, O'zbekiston",
    ru: "Ташкент, Узбекистан",
    en: "Tashkent, Uzbekistan",
  },
  allRightsReserved: {
    uz: "Barcha huquqlar himoyalangan.",
    ru: "Все права защищены.",
    en: "All rights reserved.",
  },
  testimonials: {
    uz: "Mijozlar fikri",
    ru: "Отзывы гостей",
    en: "Guest Reviews",
  },
  selectDate: { uz: "Sanani tanlang", ru: "Выберите дату", en: "Select date" },
  guests: { uz: "Mehmonlar", ru: "Гости", en: "Guests" },
  backToHome: { uz: "Bosh sahifaga", ru: "На главную", en: "Back to Home" },
  // Authentication
  sign_in: { uz: "Kirish", ru: "Войти", en: "Sign In" },
  sign_up: { uz: "Ro'yxatdan o'tish", ru: "Регистрация", en: "Sign Up" },
  sign_out: { uz: "Chiqish", ru: "Выйти", en: "Sign Out" },
  account: { uz: "Hisob", ru: "Аккаунт", en: "Account" },
  sign_in_description: { uz: "Hisobingizga kirish", ru: "Войдите в свой аккаунт", en: "Sign in to your account" },
  sign_up_description: { uz: "Yangi hisob yaratish", ru: "Создать новый аккаунт", en: "Create a new account" },
  enter_email: { uz: "Email kiriting", ru: "Введите email", en: "Enter your email" },
  enter_password: { uz: "Parol kiriting", ru: "Введите пароль", en: "Enter your password" },
  enter_full_name: { uz: "To'liq ismingizni kiriting", ru: "Введите полное имя", en: "Enter your full name" },
  enter_phone: { uz: "Telefon raqamingizni kiriting", ru: "Введите номер телефона", en: "Enter your phone number" },
  dont_have_account: { uz: "Hisobingiz yo'qmi? Ro'yxatdan o'ting", ru: "Нет аккаунта? Зарегистрируйтесь", en: "Don't have an account? Sign up" },
  already_have_account: { uz: "Hisobingiz bormi? Kirish", ru: "Уже есть аккаунт? Войдите", en: "Already have an account? Sign in" },
  processing: { uz: "Jarayonda...", ru: "Обработка...", en: "Processing..." },
  check_email_for_confirmation: { uz: "Emailingizni tekshiring va hisobingizni tasdiqlang", ru: "Проверьте ваш email и подтвердите аккаунт", en: "Check your email and confirm your account" },
  full_name_required: { uz: "To'liq ism talab qilinadi", ru: "Требуется полное имя", en: "Full name is required" },
  // Profile
  my_account: { uz: "Mening hisobim", ru: "Мой аккаунт", en: "My Account" },
  welcome: { uz: "Xush kelibsiz", ru: "Добро пожаловать", en: "Welcome" },
  profile: { uz: "Profil", ru: "Профиль", en: "Profile" },
  settings: { uz: "Sozlamalar", ru: "Настройки", en: "Settings" },
  booking_history: { uz: "Bron tarixi", ru: "История бронирований", en: "Booking History" },
  personal_information: { uz: "Shaxsiy ma'lumotlar", ru: "Личная информация", en: "Personal Information" },
  update_your_profile_information: { uz: "Profil ma'lumotlaringizni yangilang", ru: "Обновите информацию о профиле", en: "Update your profile information" },
  save_changes: { uz: "O'zgarishlarni saqlash", ru: "Сохранить изменения", en: "Save Changes" },
  updating: { uz: "Yangilanmoqda...", ru: "Обновление...", en: "Updating..." },
  profile_updated_successfully: { uz: "Profil muvaffaqiyatli yangilandi", ru: "Профиль успешно обновлен", en: "Profile updated successfully" },
  account_settings: { uz: "Hisob sozlamalari", ru: "Настройки аккаунта", en: "Account Settings" },
  manage_your_account_preferences: { uz: "Hisob sozlamalarini boshqaring", ru: "Управляйте настройками аккаунта", en: "Manage your account preferences" },
  change_password: { uz: "Parolni o'zgartirish", ru: "Изменить пароль", en: "Change Password" },
  update_your_password: { uz: "Parolingizni yangilang", ru: "Обновите свой пароль", en: "Update your password" },
  notification_settings: { uz: "Bildirishnoma sozlamalari", ru: "Настройки уведомлений", en: "Notification Settings" },
  manage_email_notifications: { uz: "Email bildirishnomalarini boshqarish", ru: "Управление email уведомлениями", en: "Manage email notifications" },
  change: { uz: "O'zgartirish", ru: "Изменить", en: "Change" },
  configure: { uz: "Sozlash", ru: "Настроить", en: "Configure" },
  your_bookings: { uz: "Sizning bronlaringiz", ru: "Ваши бронирования", en: "Your Bookings" },
  view_your_booking_history: { uz: "Bron tarixingizni ko'ring", ru: "Просмотр истории бронирований", en: "View your booking history" },
  no_bookings_yet: { uz: "Hali bron qilmagansiz", ru: "Пока нет бронирований", en: "No bookings yet" },
  you_havent_made_any_bookings: { uz: "Siz hali hech qanday bron qilmagansiz", ru: "Вы еще не сделали ни одного бронирования", en: "You haven't made any bookings yet" },
  book_now: { uz: "Hozir bron qiling", ru: "Забронировать сейчас", en: "Book Now" },
  // New profile additions
  loyalty_card: { uz: "Sodiqlik kartasi", ru: "Карта лояльности", en: "Loyalty Card" },
  loyalty_program: { uz: "Sodiqlik dasturi", ru: "Программа лояльности", en: "Loyalty Program" },
  track_your_loyalty_points_and_benefits: { uz: "Sodiqlik ballaringiz va imtiyozlaringizni kuzatib boring", ru: "Отслеживайте свои баллы лояльности и преимущества", en: "Track your loyalty points and benefits" },
  membership_level: { uz: "A'zolik darajasi", ru: "Уровень членства", en: "Membership Level" },
  points_balance: { uz: "Ballar balansi", ru: "Баланс баллов", en: "Points Balance" },
  current_tier: { uz: "Joriy daraja", ru: "Текущий уровень", en: "Current Tier" },
  member_benefits: { uz: "A'zo imtiyozlari", ru: "Преимущества участника", en: "Member Benefits" },
  view_your_past_and_current_bookings: { uz: "O'tgan va joriy bronlaringizni ko'ring", ru: "Просмотрите свои прошлые и текущие бронирования", en: "View your past and current bookings" },
  completed: { uz: "Tugallangan", ru: "Завершено", en: "Completed" },
  active: { uz: "Faol", ru: "Активно", en: "Active" },
  total: { uz: "Jami", ru: "Всего", en: "Total" },
  book_another_stay: { uz: "Yana bron qiling", ru: "Забронировать еще", en: "Book Another Stay" },
  avatar_updated: { uz: "Avatar yangilandi", ru: "Аватар обновлен", en: "Avatar updated" },
  // Room Types
  standardSingle: { uz: "Standart Bir kishilik", ru: "Стандартный одноместный", en: "Standard Single" },
  standardDouble: { uz: "Standart Ikki kishilik", ru: "Стандартный двухместный", en: "Standard Double" },
  standardTwin: { uz: "Standart Ikki krovatli", ru: "Стандартный twin", en: "Standard Twin" },
  deluxeSingle: { uz: "Deluxe Bir kishilik", ru: "Делюкс одноместный", en: "Deluxe Single" },
  deluxeDouble: { uz: "Deluxe Ikki kishilik", ru: "Делюкс двухместный", en: "Deluxe Double" },
  deluxeTwin: { uz: "Deluxe Ikki krovatli", ru: "Делюкс twin", en: "Deluxe Twin" },
  executiveSuite: { uz: "Executive Suit", ru: "Исполнительный люкс", en: "Executive Suite" },
  juniorSuite: { uz: "Junior Suit", ru: "Младший люкс", en: "Junior Suite" },
  royalSuite: { uz: "Qiroliy Suit", ru: "Королевский люкс", en: "Royal Suite" },
  accessibleRoom: { uz: "Maxsus imkoniyatlar", ru: "Доступный номер", en: "Accessible Room" },
  petFriendly: { uz: "Uy hayvonlari uchun", ru: "Для домашних животных", en: "Pet Friendly" },
  studioApartment: { uz: "Studiya kvartira", ru: "Студия-апартаменты", en: "Studio Apartment" },
  panoramicView: { uz: "Panoramali ko'rinish", ru: "Панорамный вид", en: "Panoramic View" },
  gardenView: { uz: "Bog' ko'rinishi", ru: "Вид на сад", en: "Garden View" },
  smokingRoom: { uz: "Chekish xonasi", ru: "Для курящих", en: "Smoking Room" },
  nonSmokingRoom: { uz: "Chekmaydiganlar uchun", ru: "Для некурящих", en: "Non-Smoking Room" },
  // Room Descriptions
  comfortableSingle: { uz: "Qulay bir kishilik xona, biznes safarlaringiz uchun ideal", ru: "Удобный одноместный номер, идеален для деловых поездок", en: "Comfortable single room, perfect for business trips" },
  classicDouble: { uz: "Klassik ikki kishilik xona, oilaviy dam olish uchun ajoyib", ru: "Классический двухместный номер, отличен для семейного отдыха", en: "Classic double room, great for family relaxation" },
  twinBeds: { uz: "Ikki alohida krovat, do'stlar yoki hamkorlar uchun", ru: "Две отдельные кровати, для друзей или коллег", en: "Two separate beds, for friends or colleagues" },
  luxurySingle: { uz: "Luks bir kishilik xona, premium qulayliklar bilan", ru: "Люкс одноместный номер с премиальными удобствами", en: "Luxury single room with premium amenities" },
  spaciousDouble: { uz: "Keng ikki kishilik xona, maksimal qulaylik", ru: "Просторный двухместный номер, максимальный комфорт", en: "Spacious double room, maximum comfort" },
  premiumTwin: { uz: "Premium ikki krovatli xona, zamonaviy texnologiyalar", ru: "Премиум twin номер с современными технологиями", en: "Premium twin room with modern technology" },
  businessSuite: { uz: "Biznes uchrashuvlar uchun mo'ljallangan suit", ru: "Люкс для деловых встреч", en: "Suite designed for business meetings" },
  compactSuite: { uz: "Ixcham, lekin barcha zaruratlar mavjud suit", ru: "Компактный, но полностью укомплектованный люкс", en: "Compact but fully equipped suite" },
  familyComfort: { uz: "Katta oilalar uchun qulay xona, barcha qulayliklar", ru: "Удобный номер для больших семей со всеми удобствами", en: "Comfortable room for large families with all amenities" },
  flexibleAccommodation: { uz: "Moslashuvchan joylashuv, bir nechta xonalarga bo'linadi", ru: "Гибкое размещение, можно разделить на несколько комнат", en: "Flexible accommodation, can be divided into multiple rooms" },
  ultimateLuxury: { uz: "Eng yuqori darajadagi luks, eksklyuziv xizmatlar", ru: "Высшая роскошь с эксклюзивным сервисом", en: "Ultimate luxury with exclusive services" },
  regalExperience: { uz: "Qirollik darajasidagi tajriba, mutlaq qulaylik", ru: "Королевский опыт, абсолютный комфорт", en: "Regal experience, absolute comfort" },
  romanticGetaway: { uz: "Romantik tadbirkorlik uchun ideal, romantika va qulaylik", ru: "Идеален для романтического отдыха, романтика и комфорт", en: "Perfect for romantic getaway, romance and comfort" },
  wheelchairFriendly: { uz: "Invalid aravachalar uchun moslashtirilgan, maxsus kirish", ru: "Адаптирован для инвалидных колясок, специальный доступ", en: "Wheelchair accessible with special entrance" },
  welcomePets: { uz: "Uy hayvonlariga do'stona muhit, maxsus qoidalar", ru: "Дружелюбная среда для домашних животных, специальные правила", en: "Pet-friendly environment with special rules" },
  selfCatering: { uz: "O'z oshxonangiz bilan, mustaqil tayyorlash imkoniyati", ru: "С собственной кухней, возможность самостоятельного приготовления", en: "With your own kitchen, self-catering capability" },
  cityViews: { uz: "Shahar manzarasi, balanddan chiroyli ko'rinish", ru: "Вид на город, красивый обзор с высоты", en: "City views, beautiful sight from height" },
  natureViews: { uz: "Tabiat manzarasi, tinchlik va sokinlik", ru: "Вид на природу, спокойствие и умиротворение", en: "Nature views, peace and tranquility" },
  designatedArea: { uz: "Belgilangan chekish hududi, boshqa mehmonlarga ta'sir qilmaydi", ru: "Обозначенная зона для курения, не влияет на других гостей", en: "Designated smoking area, doesn't affect other guests" },
  freshAirGuaranteed: { uz: "Yangi havo kafolati, tabiiy shamollash tizimi", ru: "Гарантированный свежий воздух, естественная вентиляция", en: "Fresh air guaranteed, natural ventilation system" },
};

interface LanguageContextType {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: "en",
  setLang: () => {},
  t: (key) => key,
});

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Lang>("en");

  const t = useCallback(
    (key: string) => translations[key]?.[lang] || key,
    [lang]
  );

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
