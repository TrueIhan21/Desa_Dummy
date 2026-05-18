"use client";

import { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import ComplaintForm from "@/components/ComplaintForm";
import { db } from "@/lib/firebase";
import { defaultVillageData, type VillageData } from "@/lib/villageData";

export default function VillageHome() {
  const [villageData, setVillageData] = useState<VillageData>(
    defaultVillageData
  );

  useEffect(() => {
    if (!process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID) {
      return;
    }

    const loadData = async () => {
      try {
        const snapshot = await getDoc(doc(db, "site", "home"));
        if (snapshot.exists()) {
          setVillageData(snapshot.data() as VillageData);
        }
      } catch (error) {
        console.error("Failed to load Firestore data", error);
      }
    };

    loadData();
  }, []);

  return (
    <div className="text-foreground">
      <header className="sticky top-0 z-20 border-b border-border bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-muted">
              Website Resmi
            </p>
            <h1 className="text-lg font-semibold">{villageData.hero.name}</h1>
          </div>
          <nav className="hidden gap-6 text-sm font-medium text-muted md:flex">
            <a className="hover:text-foreground" href="#beranda">
              Beranda
            </a>
            <a className="hover:text-foreground" href="#profil">
              Profil
            </a>
            <a className="hover:text-foreground" href="#geografis">
              Geografis
            </a>
            <a className="hover:text-foreground" href="#potensi">
              Potensi
            </a>
            <a className="hover:text-foreground" href="#kontak">
              Kontak
            </a>
          </nav>
          <a
            className="rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-accent-strong"
            href="#pengaduan"
          >
            Kirim Pengaduan
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6">
        <section
          id="beranda"
          className="grid gap-10 pb-20 pt-16 md:grid-cols-[1.2fr_0.8fr]"
        >
          <div className="space-y-6">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-muted">
              {villageData.hero.slogan}
            </p>
            <h2 className="text-4xl leading-tight md:text-5xl">
              {villageData.hero.name}
            </h2>
            <p className="text-lg text-muted">
              {villageData.hero.highlight}
            </p>
            <div className="flex flex-wrap gap-4">
              {villageData.hero.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-border bg-surface px-5 py-3 shadow-sm"
                >
                  <p className="text-xs uppercase tracking-[0.3em] text-muted">
                    {stat.label}
                  </p>
                  <p className="text-2xl font-semibold text-foreground">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-3xl border border-border bg-[linear-gradient(135deg,#2f6b3f,#84b97e)] p-6 text-white shadow-lg">
            <div className="rounded-2xl border border-white/30 bg-white/10 p-6">
              <p className="text-xs uppercase tracking-[0.3em] text-white/70">
                Foto Desa
              </p>
              <h3 className="text-2xl">Kantor Desa & Pemandangan</h3>
              <p className="mt-3 text-sm text-white/80">
                Tempat informasi layanan warga dan pusat kegiatan masyarakat.
              </p>
              <div className="mt-6 rounded-2xl border border-white/30 bg-white/20 px-4 py-3 text-sm">
                Tambahkan foto terbaik desa di sini.
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-10 pb-20 md:grid-cols-[0.8fr_1.2fr]">
          <div className="rounded-3xl border border-border bg-surface p-6 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent text-xl font-semibold text-white">
                KF
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-muted">
                  Sambutan Kepala Desa
                </p>
                <h3 className="text-2xl">{villageData.welcome.name}</h3>
                <p className="text-sm text-muted">{villageData.welcome.title}</p>
              </div>
            </div>
            <p className="mt-6 text-base text-muted">
              {villageData.welcome.message}
            </p>
          </div>
          <div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-muted">
                  Sekilas Berita
                </p>
                <h3 className="text-3xl">Kabar Terbaru Desa</h3>
              </div>
              <span className="rounded-full border border-border px-3 py-1 text-xs font-semibold text-muted">
                3 Artikel Terbaru
              </span>
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {villageData.news.map((item) => (
                <article
                  key={item.title}
                  className="rounded-2xl border border-border bg-surface p-5 shadow-sm"
                >
                  <p className="text-xs uppercase tracking-[0.3em] text-muted">
                    {item.category}
                  </p>
                  <h4 className="mt-3 text-lg">{item.title}</h4>
                  <p className="mt-2 text-sm text-muted">{item.excerpt}</p>
                  <p className="mt-4 text-xs text-muted">{item.date}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="profil" className="grid gap-6 pb-20 md:grid-cols-2">
          <div className="rounded-3xl border border-border bg-surface p-6 shadow-sm">
            <p className="text-xs uppercase tracking-[0.3em] text-muted">
              Sejarah Desa
            </p>
            <h3 className="mt-3 text-2xl">Jejak Perjalanan</h3>
            <p className="mt-4 text-sm text-muted">
              {villageData.profile.history}
            </p>
          </div>
          <div className="rounded-3xl border border-border bg-surface p-6 shadow-sm">
            <p className="text-xs uppercase tracking-[0.3em] text-muted">
              Visi & Misi
            </p>
            <h3 className="mt-3 text-2xl">Arah dan Tujuan</h3>
            <p className="mt-4 text-sm text-muted">
              {villageData.profile.vision}
            </p>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              {villageData.profile.mission.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-1 h-2 w-2 rounded-full bg-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="rounded-3xl border border-border bg-surface p-6 shadow-sm">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-muted">
                Struktur Organisasi
              </p>
              <h3 className="mt-3 text-2xl">Perangkat Desa</h3>
            </div>
            <p className="text-sm text-muted">
              Bagan utama pemerintahan desa yang melayani warga sehari-hari.
            </p>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {villageData.organization.map((person) => (
              <div
                key={person.role}
                className="rounded-2xl border border-border bg-white/60 p-4"
              >
                <p className="text-xs uppercase tracking-[0.3em] text-muted">
                  {person.role}
                </p>
                <p className="mt-2 text-lg font-semibold text-foreground">
                  {person.name}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section id="geografis" className="grid gap-6 pb-20 pt-16 md:grid-cols-2">
          <div className="rounded-3xl border border-border bg-surface p-6 shadow-sm">
            <p className="text-xs uppercase tracking-[0.3em] text-muted">
              Geografis
            </p>
            <h3 className="mt-3 text-2xl">Luas dan Batas Wilayah</h3>
            <p className="mt-4 text-sm text-muted">
              Luas wilayah desa mencapai {villageData.geo.area}. Batas-batas desa
              ditetapkan bersama wilayah sekitar agar pengelolaan lahan lebih
              tertib.
            </p>
            <dl className="mt-4 grid gap-3 text-sm text-muted">
              <div className="flex justify-between">
                <dt>Utara</dt>
                <dd>{villageData.geo.north}</dd>
              </div>
              <div className="flex justify-between">
                <dt>Selatan</dt>
                <dd>{villageData.geo.south}</dd>
              </div>
              <div className="flex justify-between">
                <dt>Barat</dt>
                <dd>{villageData.geo.west}</dd>
              </div>
              <div className="flex justify-between">
                <dt>Timur</dt>
                <dd>{villageData.geo.east}</dd>
              </div>
            </dl>
          </div>
          <div className="rounded-3xl border border-border bg-surface p-6 shadow-sm">
            <p className="text-xs uppercase tracking-[0.3em] text-muted">
              Demografi
            </p>
            <h3 className="mt-3 text-2xl">Data Penduduk</h3>
            <div className="mt-4 grid gap-3">
              {villageData.demography.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between rounded-2xl border border-border bg-white/60 px-4 py-3"
                >
                  <p className="text-sm text-muted">{item.label}</p>
                  <p className="text-sm font-semibold text-foreground">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="potensi" className="grid gap-6 pb-20 md:grid-cols-2">
          <div className="rounded-3xl border border-border bg-surface p-6 shadow-sm">
            <p className="text-xs uppercase tracking-[0.3em] text-muted">
              Produk Unggulan
            </p>
            <h3 className="mt-3 text-2xl">Potensi Ekonomi</h3>
            <ul className="mt-4 space-y-3 text-sm text-muted">
              {villageData.potentials.products.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-border bg-surface p-6 shadow-sm">
            <p className="text-xs uppercase tracking-[0.3em] text-muted">
              Wisata Desa
            </p>
            <h3 className="mt-3 text-2xl">Destinasi Favorit</h3>
            <ul className="mt-4 space-y-3 text-sm text-muted">
              {villageData.potentials.tourism.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          id="kontak"
          className="grid gap-6 pb-20 md:grid-cols-[1.1fr_0.9fr]"
        >
          <div className="rounded-3xl border border-border bg-surface p-6 shadow-sm">
            <p className="text-xs uppercase tracking-[0.3em] text-muted">
              Kontak Desa
            </p>
            <h3 className="mt-3 text-2xl">Alamat & Layanan</h3>
            <p className="mt-4 text-sm text-muted">
              {villageData.contact.address}
            </p>
            <div className="mt-4 space-y-2 text-sm text-muted">
              <p>
                <strong className="text-foreground">WhatsApp:</strong>{" "}
                {villageData.contact.whatsapp}
              </p>
              <p>
                <strong className="text-foreground">Email:</strong>{" "}
                {villageData.contact.email}
              </p>
            </div>
            <div className="mt-6 overflow-hidden rounded-2xl border border-border">
              <iframe
                title="Peta Kantor Desa"
                src={villageData.contact.mapEmbed}
                className="h-64 w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
          <div id="pengaduan">
            <ComplaintForm />
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-background/80 py-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 text-sm text-muted md:flex-row md:items-center md:justify-between">
          <p>Hak Cipta 2026 Desa Sumber Rejo. Semua hak dilindungi.</p>
          <p>Pelayanan: Senin - Jumat, 08.00 - 15.00 WIB</p>
        </div>
      </footer>
    </div>
  );
}
