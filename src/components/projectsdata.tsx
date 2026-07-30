import mechanic1 from "../assets/projects/mechanic1.jpeg";
import mechanic2 from "../assets/projects/mechanic2.jpeg";
import saloon1 from "../assets/projects/saloon1.jpeg";
import salon from "../assets/projects/salon.mp4";
import wellness from "../assets/projects/wellness.jpeg";
import wellness2 from "../assets/projects/wellness2.png";




export const projects = [
 {
  slug: "car-mechanic-app",
  title: "Car Mechanic Finder App",
  summary: "A full-stack mobile app built with React Native to connect car owners with nearby mechanics. Simplifies booking, payments, and service tracking.",
  features: [
    "🔧 Mechanic Discovery: Find verified mechanics using real-time map integration.",
    "📅 Appointment Booking: Schedule appointments with mechanic availability.",
    "💳 Secure Payment System: Make in-app payments with integrated gateways.",
    "⭐ Reviews & Ratings: View and leave reviews to ensure quality and trust.",
    "📍 Live Location Tracking: GPS-powered shop locations and directions.",
    "👨‍🔧 Mechanic Profiles: See services, availability, and pricing.",
    "🔄 Real-time Updates: Booking confirmations, reminders, and push alerts.",
  ],
  tech: ["React Native", "Firebase", "Google Maps API", "Stripe", "Redux"],
  images: [
    mechanic1,
mechanic2  ]
},

{
  slug: "salon-app",
  title: "Salon App",
  summary: "A full-stack mobile app built with React Native to connect users with nearby barbers. Users can book appointments, view barber styles, make payments, and more.",
  features: [
    "💇 Barber Discovery: Find nearby barbers using Google Maps integration.",
    "📅 Appointment Booking: Select preferred barber, service, and time slot.",
    "📸 Style Showcase: Barbers can upload and display their latest haircuts and styles.",
    "🕒 Schedule Management: Barbers set their availability and working hours.",
    "💳 Payment Integration: In-app secure payments through Stripe or similar gateways.",
    "⭐ Review & Rating System: Customers can rate and review barber services.",
    "🔔 Real-time Notifications: Receive confirmations, reminders, and updates instantly.",
  ],
  tech: ["React Native", "Firebase", "Google Maps API", "Stripe", "Redux"],
  images: [
    saloon1,
    salon
  ]
},

{
  slug: "medical-app",
  title: "WellnessLink App",
  summary: "A full-stack medical appointment booking app built with React Native to connect patients with nearby doctors and clinics. Users can find specialists, book appointments, chat or video consult, make secure payments, and manage their health easily.",
  features: [
    "🩺 Doctor & Clinic Discovery: Locate nearby healthcare providers using Google Maps integration.",
    "📅 Appointment Booking: Book consultations with available doctors at preferred times.",
    "📄 Doctor Profiles: View doctor specialties, experience, availability, and consultation fees.",
    "💬 In-app Chat: Communicate with doctors before or after appointments for quick queries.",
    "📹 Video Consultation: Attend virtual appointments via secure video calls within the app.",
    "🕒 Schedule Management: Doctors can manage their time slots and availability.",
    "💳 Payment Integration: Make secure payments for appointments within the app.",
    "⭐ Review & Rating System: Patients can rate and review their healthcare experiences.",
    "🔔 Real-time Notifications: Receive appointment reminders, confirmations, and updates."
  ],
  tech: ["React Native", "Firebase", "Google Maps API", "Stripe", "Redux", "WebRTC", "Firebase Realtime DB"],
  images: [
    wellness,
    wellness2,

    

  ]
}


  
];