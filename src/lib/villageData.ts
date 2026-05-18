import { doc, getDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";

type VillageData = {
  hero: {
    name: string;
    slogan: string;
    highlight: string;
    stats: { label: string; value: string }[];
  };
  welcome: {
    name: string;
    title: string;
    message: string;
  };
  news: {
    title: string;
    date: string;
    excerpt: string;
    category: string;
  }[];
  profile: {
    history: string;
    vision: string;
    mission: string[];
  };
  organization: { role: string; name: string }[];
  geo: {
    area: string;
    north: string;
    south: string;
    west: string;
    east: string;
  };
  demography: { label: string; value: string }[];
  potentials: {
    products: string[];
    tourism: string[];
  };
  contact: {
    address: string;
    whatsapp: string;
    email: string;
    mapEmbed: string;
  };
};

export const defaultVillageData: VillageData = {
  hero: {
    name: "Desa Sumber Rejo",
    slogan: "Harmoni Tani, Lestari Budaya, Sejahtera Bersama",
    highlight: "Desa yang tumbuh dari gotong royong dan kekuatan alamnya.",
    stats: [
      { label: "Keluarga", value: "1.248" },
      { label: "Luas Wilayah", value: "1.320 Ha" },
      { label: "UMKM Aktif", value: "86" },
    ],
  },
  welcome: {
    name: "H. Ahmad Fadli",
    title: "Kepala Desa Sumber Rejo",
    message:
      "Selamat datang di website resmi desa. Kami membuka ruang komunikasi yang jujur dan cepat agar pelayanan publik semakin dekat dengan warga.",
  },
  news: [
    {
      title: "Panen Raya Padi Organik 2026",
      date: "15 Mei 2026",
      excerpt:
        "Kelompok tani berkolaborasi dengan BUMDes untuk meningkatkan nilai jual padi organik.",
      category: "Pertanian",
    },
    {
      title: "Pelatihan Digital untuk Pelaku UMKM",
      date: "02 Mei 2026",
      excerpt:
        "Warga belajar pemasaran online agar produk lokal dapat menembus pasar nasional.",
      category: "Pemberdayaan",
    },
    {
      title: "Festival Sungai Bersih",
      date: "25 April 2026",
      excerpt:
        "Gerakan bersama menjaga aliran sungai sekaligus memperkenalkan wisata air desa.",
      category: "Lingkungan",
    },
  ],
  profile: {
    history:
      "Desa Sumber Rejo berdiri pada 1912 sebagai permukiman petani yang berkembang di sekitar mata air utama. Dari generasi ke generasi, desa ini menjaga tradisi bertani sekaligus terbuka pada inovasi.",
    vision:
      "Menjadi desa mandiri yang berbudaya, produktif, dan ramah lingkungan.",
    mission: [
      "Meningkatkan pelayanan publik yang cepat, ramah, dan transparan.",
      "Menguatkan ekonomi desa melalui UMKM dan pertanian berkelanjutan.",
      "Melestarikan budaya lokal sebagai identitas bersama.",
    ],
  },
  organization: [
    { role: "Kepala Desa", name: "H. Ahmad Fadli" },
    { role: "Sekretaris Desa", name: "Nurul Aisyah" },
    { role: "Kaur Keuangan", name: "Rizky Pratama" },
    { role: "Kaur Pemerintahan", name: "Siti Rahmah" },
    { role: "Kaur Perencanaan", name: "Yoga Santosa" },
    { role: "Kasi Pelayanan", name: "Dewi Kartika" },
  ],
  geo: {
    area: "1.320 Ha",
    north: "Desa Mekar Jaya",
    south: "Hutan Lindung Bukit Asri",
    west: "Sungai Tanjung",
    east: "Kecamatan Wanaraja",
  },
  demography: [
    { label: "Jumlah Penduduk", value: "4.985 Jiwa" },
    { label: "Laki-laki", value: "2.480 Jiwa" },
    { label: "Perempuan", value: "2.505 Jiwa" },
    { label: "Mata Pencaharian Dominan", value: "Pertanian & UMKM" },
  ],
  potentials: {
    products: [
      "Beras organik premium",
      "Kerajinan anyaman bambu",
      "Kopi robusta lokal",
      "Olahan singkong dan keripik rempah",
    ],
    tourism: [
      "Wisata susur sungai dan perahu bambu",
      "Kampung budaya dan rumah adat",
      "Pusat kuliner tradisional akhir pekan",
    ],
  },
  contact: {
    address:
      "Jl. Raya Sumber Rejo No. 12, Kecamatan Wanaraja, Kabupaten Garut, Jawa Barat",
    whatsapp: "+62 812-3456-7890",
    email: "admin@desasumberrejo.id",
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3955.1634091904865!2d107.874096!3d-7.213448!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68008aa58992df%3A0x3ee2cb4f5d14a3b!2sGarut!5e0!3m2!1sen!2sid!4v1715900000000!5m2!1sen!2sid",
  },
};

export async function getVillageData(): Promise<VillageData> {
  if (!process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID) {
    return defaultVillageData;
  }

  try {
    const snapshot = await getDoc(doc(db, "site", "home"));
    if (!snapshot.exists()) {
      return defaultVillageData;
    }

    return snapshot.data() as VillageData;
  } catch (error) {
    console.error("Failed to load Firestore data", error);
    return defaultVillageData;
  }
}

export type { VillageData };
