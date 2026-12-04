// Import foto lokal biar otomatis ke-bundle & dioptimasi Vite
import foto1 from "../assets/photos/foto1.webp";
import foto2 from "../assets/photos/foto2.webp";
import foto3 from "../assets/photos/foto3.webp";
import foto4 from "../assets/photos/foto4.webp";
import foto5 from "../assets/photos/foto5.webp";

export const relationshipConfig = {
  startDate: "2025-10-25T00:00:00",
  coupleNames: "Syaviq & Khesya",
};

export const playlist = [
  {
    id: 1,
    title: "Sweet",
    artist: "Cigarettes After Sex",
    src: "/audio/Sweet_Cigarettes_After_Sex.mp3",
    vinylColor: "#1E1B18",
  },
  {
    id: 2,
    title: "Love",
    artist: "Keyshia Cole",
    src: "/audio/Love_Keyshia_Cole.mp3",
    vinylColor: "#8C4A38",
  },
  {
    id: 3,
    title: "Selaras",
    artist: "Kunto Aji & Nadin Amizah",
    src: "/audio/Selaras_Kunto_Aji_Nadin_Amizah.mp3",
    vinylColor: "#5C6B58",
  },
  {
    id: 4,
    title: "Just The Way You Are",
    artist: "Bruno Mars",
    src: "/audio/Just_the_Way_You_Are_Bruno_Mars.mp3",
    vinylColor: "#A67B5B",
  },
];

export const timelineMemories = [
  {
    id: 1,
    photo: foto1,
    date: "25 Okt 2025",
    caption: "Confess Moment",
    story:
      "Hari dimana kita berfikir akan menjadi hari terakhir bertemu, Ternyata menjadi awal dari kisah kita",
    angle: -3,
    align: "left",
    tapeType: "cream",
    tapePosition: "top-center",
    sticker: "flower",
    speed: -0.07,
  },
  {
    id: 2,
    photo: foto2,
    date: "15 Jan 2026",
    caption: "Momen Duduk Bersama",
    story:
      "Momen kita duduk bareng sambil berbagi cerita.",
    angle: 2.5,
    align: "right",
    tapeType: "kraft",
    tapePosition: "top-left",
    sticker: "note-brighten",
    speed: 0.06,
  },
  {
    id: 3,
    photo: foto3,
    date: "18 Apr 2026",
    caption: "Momen Ketika Aku Melakukan Perpisahan Sekolah",
    story: "Momen kita sama-sama merasakan kegembiraan di hari aku perpisahan sekolah.",
    angle: -2,
    align: "left",
    tapeType: "foil",
    tapePosition: "top-right",
    sticker: "stamp",
    speed: -0.06,
  },
  {
    id: 4,
    photo: foto4,
    date: "18 Apr 2026",
    caption: "Di Depan Lorong Sekolah",
    story:
      "Saat kita berfoto di depan lorong sekolah.",
    angle: 3,
    align: "right",
    tapeType: "torn",
    tapePosition: "top-center",
    sticker: "botanical-card",
    speed: 0.05,
  },
  {
    id: 5,
    photo: foto5,
    date: "16 Mei 2026",
    caption: "Momen aku merayakan kelulusan sekolah",
    story:
      "Kamu datang di hari aku resmi lulus sekolah.",
    angle: -2.5,
    align: "center",
    tapeType: "cream",
    tapePosition: "top-left",
    sticker: "note-everything",
    speed: -0.07,
  },
];