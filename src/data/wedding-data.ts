export interface CouplePerson {
  name: string;
  teluguName: string;
  role: string;
  parents: string;
  grandparents?: string;
  description?: string;
  image: string;
  instagram?: string;
}

export interface WeddingEvent {
  id: string;
  title: string;
  teluguTitle?: string;
  date: string;
  time: string;
  venue: string;
  address?: string;
  description?: string;
  dressCode?: string;
  isMainEvent?: boolean;
  googleMapsUrl?: string;
  icon: "kalash" | "mehendi" | "mandapam" | "reception";
}

export interface GalleryPhoto {
  id: string;
  src: string;
  caption: string;
  category: "all" | "traditional" | "pre-wedding" | "candid";
  aspect: "portrait" | "landscape" | "square";
}

export interface WeddingConfig {
  couple: {
    bride: CouplePerson;
    groom: CouplePerson;
  };
  shlokas: {
    sanskritGanesha: string;
    teluguGanesha: string;
    blessingTelugu?: string;
    blessingEnglish?: string;
  };
  weddingDateTime: {
    iso: string;
    dateFormatted: string;
    dayFormatted: string;
    muhurthamTime: string;
    muhurthamTelugu: string;
    teluguTithi: string;
    timezone: string;
  };
  events: WeddingEvent[];
  venue: {
    name: string;
    teluguName?: string;
    address: string;
    city: string;
    state: string;
    pincode: string;
    landmarks?: string;
    googleMapsUrl?: string;
    googleMapsEmbedUrl?: string;
    residenceMapsUrl?: string;
    residenceMapsEmbedUrl?: string;
    parkingNotes?: string;
    showMapEmbed: boolean;
  };
  gallery: GalleryPhoto[];
  rsvp: {
    enabled: boolean;
    deadline?: string;
    maxGuests: number;
    contactPhone?: string;
    contactEmail?: string;
    googleSheetWebhookUrl?: string;
  };
  audio: {
    enabled: boolean;
    title?: string;
    subtitle?: string;
    src: string;
  };
}

export const weddingConfig: WeddingConfig = {
  couple: {
    bride: {
      name: "Dr. Alekhya",
      teluguName: "చి||ల||సౌ|| డా|| అలేఖ్య",
      role: "Meet the Bride",
      parents: "Sri Kothakota Sudhakar & Smt. Dhana Lakshmi",
      grandparents: "MBBS, MS (Obstetrics & Gynecology)",
      description: "Only daughter of Sri Kothakota Sudhakar & Smt. Dhana Lakshmi • Fareedpeta, Srikakulam District.",
      image: "/images/bride.jpg",
    },
    groom: {
      name: "Hari Krishna",
      teluguName: "చి|| హరి కృష్ణ",
      role: "Meet the Groom",
      parents: "Sri Paidi Venu Gopalam & Smt. Bharathamma",
      grandparents: "B.Tech.",
      description:
        "Only son of Sri Paidi Venu Gopalam (AP BJP State Vice President) & Smt. Bharathamma (34th Ward Corporator, Srikakulam Municipal Corporation).",
      image: "/images/groom.jpg",
    },
  },
  shlokas: {
    sanskritGanesha: "॥ श्री गणेशाय नमः ॥",
    teluguGanesha: "॥ శ్రీ గణేశాయ నమః ॥",
    blessingTelugu: "కల్యాణ వైభోగమే",
    blessingEnglish:
      "With the loving blessings of Sri Paidi Venu Gopalam & Smt. Bharathamma, we cordially invite your gracious presence with family & friends as we unite Dr. Alekhya and Hari Krishna in sacred matrimony.",
  },
  weddingDateTime: {
    iso: "2027-01-02T03:31:00+05:30",
    dateFormatted: "Friday, January 1, 2027",
    dayFormatted: "Friday Night / Early Hours of Saturday (Jan 2)",
    muhurthamTime: "3:31 AM (Early Hours of Saturday, Jan 2)",
    muhurthamTelugu: "శుభ ముహూర్తం : రాత్రి గం|| 3:31 ని||లకు (తెల్లవారుజాము శనివారం)",
    teluguTithi: "శుక్రవారం రాత్రి • తెల్లవారుజాము శనివారం (జనవరి 2)",
    timezone: "Asia/Kolkata",
  },
  events: [
    {
      id: "event-mehendi",
      title: "Mehendi",
      teluguTitle: "మెహందీ వేడుక",
      date: "Tuesday, December 29, 2026",
      time: "3:00 PM onwards",
      venue: "Srikakulam District",
      description:
        "An afternoon filled with intricate henna artistry, joyful music, and warm blessings from family and loved ones.",
      dressCode: "Festive Green & Bright Ethnic Hues",
      googleMapsUrl: "https://maps.app.goo.gl/xqM3kVX1XtFppHL98?g_st=aw",
      icon: "mehendi",
    },
    {
      id: "event-pradhanam",
      title: "Pradhanam",
      teluguTitle: "ప్రధానం & విందు",
      date: "Wednesday, December 30, 2026",
      time: "12:00 PM (Dinner follows after ceremony)",
      venue: "Srikakulam District",
      description:
        "The sacred traditional Pradhanam engagement rituals and formal blessings, followed by celebratory dinner with family and guests.",
      dressCode: "Traditional South Indian Pattu Silks",
      googleMapsUrl: "https://maps.app.goo.gl/xqM3kVX1XtFppHL98?g_st=aw",
      icon: "kalash",
    },
    {
      id: "event-haldi",
      title: "Haldi",
      teluguTitle: "పసుపు కుంకుమ (హల్దీ)",
      date: "Thursday, December 31, 2026",
      time: "3:00 PM onwards",
      venue: "SVA Grand Conventions & Resorts",
      address: "Beside Kendriya Vidyalayam, Near Tata Motors, Peddapadu, Srikakulam District — 532401",
      description:
        "A radiant afternoon of sacred turmeric blessings, joyful laughter, and traditional Nalugu celebrations.",
      dressCode: "Shades of Marigold & Yellow Ethnic Wear",
      googleMapsUrl: "https://maps.app.goo.gl/FiVcQdSv6nxH4Z467?g_st=aw",
      icon: "kalash",
    },
    {
      id: "event-sangeeth",
      title: "Sangeeth",
      teluguTitle: "సంగీత్ వేడుక",
      date: "Thursday, December 31, 2026",
      time: "7:00 PM onwards",
      venue: "SVA Grand Conventions & Resorts",
      address: "Beside Kendriya Vidyalayam, Near Tata Motors, Peddapadu, Srikakulam District — 532401",
      description:
        "An enchanting New Year’s Eve celebration of music, dance performances, and joyful family warmth.",
      dressCode: "Glamorous Festive & Indo-Western Attire",
      googleMapsUrl: "https://maps.app.goo.gl/FiVcQdSv6nxH4Z467?g_st=aw",
      icon: "reception",
    },
    {
      id: "event-muhurtham",
      title: "Wedding & Sumuhurtham",
      teluguTitle: "శుభ వివాహం & మధుపర్క విందు",
      date: "Friday, January 1, 2027 (Early hours of Saturday, Jan 2)",
      time: "Dinner: 7:00 PM onwards (Jan 1) • Muhurtham: 3:31 AM (Early hours of Sat, Jan 2)",
      venue: "SVA Grand Conventions & Resorts",
      address: "Beside Kendriya Vidyalayam, Near Tata Motors, NH-16, Peddapadu, Srikakulam District — 532401",
      description:
        "Wedding Dinner begins on Friday, 1 January 2027 from 7:00 PM onwards, leading into the auspicious Vedic Sumuhurtham at 3:31 AM in the early hours of Saturday (2 January 2027).",
      dressCode: "Traditional Kanchipuram Pattu Sarees & Pattu Dhoti Kurta",
      isMainEvent: true,
      googleMapsUrl: "https://maps.app.goo.gl/FiVcQdSv6nxH4Z467?g_st=aw",
      icon: "mandapam",
    },
  ],
  venue: {
    name: "SVA Grand Conventions & Resorts",
    teluguName: "ఎస్.వి.ఎ. గ్రాండ్ కన్వెన్షన్స్ & రిసార్ట్స్",
    address: "Beside Kendriya Vidyalayam, Near Tata Motors, NH-16, Peddapadu",
    city: "Srikakulam District",
    state: "Andhra Pradesh",
    pincode: "532401",
    landmarks: "Beside Kendriya Vidyalayam, Near Tata Motors, NH-16, Peddapadu",
    googleMapsUrl: "https://maps.app.goo.gl/FiVcQdSv6nxH4Z467?g_st=aw",
    googleMapsEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3788.5!2d83.9412591!3d18.3262473!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a3c3f4642a0c9bd%3A0xa8dd05926de7bdb2!2sSVA%20GRAND%20Conventions%20and%20Resorts!5e0!3m2!1sen!2sin!4v1710000000000!5m2!1sen!2sin",
    residenceMapsUrl: "https://maps.app.goo.gl/xqM3kVX1XtFppHL98?g_st=aw",
    residenceMapsEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3789.0!2d83.8534237!3d18.289828!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTjCsDE3JzIzLjQiTiA4M8KwNTEnMTIuMyJF!5e0!3m2!1sen!2sin!4v1710000000000!5m2!1sen!2sin",
    parkingNotes:
      "Wedding Dinner on Friday, 1 January 2027 from 7:00 PM onwards. Ample parking space available at the venue entrance.",
    showMapEmbed: true,
  },
  gallery: [
    {
      id: "photo-1",
      src: "/images/gallery-1.jpg",
      caption: "Dr. Alekhya & Hari Krishna — Rooted in Grace & Tradition",
      category: "traditional",
      aspect: "landscape",
    },
    {
      id: "photo-2",
      src: "/images/gallery-2.jpg",
      caption: "Warm Smiles & Quiet Companionship",
      category: "traditional",
      aspect: "landscape",
    },
    {
      id: "photo-3",
      src: "/images/gallery-3.jpg",
      caption: "Together on Every Step Ahead",
      category: "candid",
      aspect: "landscape",
    },
    {
      id: "photo-4",
      src: "/images/gallery-4.jpg",
      caption: "Misty Hills & Timeless Moments Together",
      category: "pre-wedding",
      aspect: "landscape",
    },
    {
      id: "photo-5",
      src: "/images/gallery-5.jpg",
      caption: "Serene Morning Embrace Amidst the Pines",
      category: "pre-wedding",
      aspect: "landscape",
    },
    {
      id: "photo-6",
      src: "/images/gallery-6.jpg",
      caption: "Cherished Pre-Wedding Memories in the Mist",
      category: "pre-wedding",
      aspect: "landscape",
    },
    {
      id: "photo-7",
      src: "/images/gallery-7.jpg",
      caption: "Quiet Promise Beneath the Canopy",
      category: "pre-wedding",
      aspect: "landscape",
    },
    {
      id: "photo-8",
      src: "/images/gallery-8.jpg",
      caption: "Lost in Each Other's Gaze",
      category: "pre-wedding",
      aspect: "landscape",
    },
    {
      id: "photo-9",
      src: "/images/gallery-9.jpg",
      caption: "Golden Reflections by the Shore",
      category: "pre-wedding",
      aspect: "landscape",
    },
    {
      id: "photo-10",
      src: "/images/gallery-10.jpg",
      caption: "Two Hearts, One Endless Horizon",
      category: "pre-wedding",
      aspect: "landscape",
    },
    {
      id: "photo-11",
      src: "/images/gallery-11.jpg",
      caption: "Laughter & Vibrant Candid Joy",
      category: "candid",
      aspect: "landscape",
    },
    {
      id: "photo-12",
      src: "/images/gallery-12.jpg",
      caption: "Playful Moments of Pure Happiness",
      category: "candid",
      aspect: "landscape",
    },
  ],
  rsvp: {
    enabled: true,
    deadline: "December 27, 2026",
    maxGuests: 6,
    googleSheetWebhookUrl:
      "https://script.google.com/macros/s/AKfycbzQNYJva6qbFmPGH6eOkRURFL4rY367fr_iPuFgIV5vhap8wEGyuk2bEiHMCFCxp0hP/exec",
  },
  audio: {
    enabled: true,
    title: "Mangala Vaadhyam",
    subtitle: "Nadaswaram & Thavil Traditional Wedding Harmony",
    src: "/audio/seetha-kalyana.mp3",
  },
};
