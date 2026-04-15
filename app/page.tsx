/**
 * ============================================================
 *  ANA SAYFA — Tek Sayfalık Portfolyo Şablonu
 * ============================================================
 *
 *  Bu dosya portfolyonun tüm bölümlerini içerir:
 *    1. Hero / Tanıtım  (profil fotoğrafı + dekoratif pattern)
 *    2. Hakkımda
 *    3. Yetenekler
 *    4. Projeler          (proje görselleri ile)
 *    5. İletişim
 *    6. Footer
 *
 *  📌 TÜM İÇERİK "data.json" DOSYASINDAN OKUNUR.
 *  Herhangi bir bilgiyi değiştirmek için sadece
 *  data.json dosyasını düzenlemeniz yeterlidir.
 *
 * ============================================================
 */

/* ─── JSON verisini içe aktarıyoruz ─── */
import data from "@/data.json";

/* ─── Next.js'in optimize resim bileşeni ─── */
import Image from "next/image";

export default function Home() {
  return (
    <>
      {/* ════════════════════════════════════════════
          NAVİGASYON ÇUBUĞU
          Sayfanın en üstünde sabit duran basit menü.
          ════════════════════════════════════════════ */}
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-background/80 border-b border-border">
        <div className="max-w-3xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* ─── data.json'dan isim okunuyor ─── */}
          <a href="#hero" className="text-sm font-medium tracking-wide">
            {data.name} {data.surname}
          </a>

          {/* ─── Menü linkleri ─── */}
          <div className="flex gap-6 text-sm text-muted">
            <a
              href="#about"
              className="hover:text-foreground transition-colors"
            >
              Hakkımda
            </a>
            <a
              href="#skills"
              className="hover:text-foreground transition-colors"
            >
              Yetenekler
            </a>
            <a
              href="#projects"
              className="hover:text-foreground transition-colors"
            >
              Projeler
            </a>
            <a
              href="#contact"
              className="hover:text-foreground transition-colors"
            >
              İletişim
            </a>
          </div>
        </div>
      </nav>

      <main className="flex-1">
        {/* ════════════════════════════════════════════
            HERO BÖLÜMÜ
            İlk izlenim — Profil fotoğrafı, dekoratif
            pattern, isim, unvan ve konum.
            ════════════════════════════════════════════ */}
        <section
          id="hero"
          className="relative max-w-3xl mx-auto px-6 pt-24 pb-20"
        >
          {/*
            ─── DEKORATİF DOT-GRİD PATTERN ───
            Saf CSS ile oluşturulan nokta deseni. Sayfa arka planına
            organik bir doku katar. Öğrenciler boyut ve opaklığı
            değiştirerek özelleştirebilir.
          */}
          <div
            className="pointer-events-none absolute inset-0 -top-24 opacity-[0.35]"
            style={{
              backgroundImage:
                "radial-gradient(circle, #c4b5a8 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />

          {/* İçerik — pattern'in üstünde durması için relative */}
          <div className="relative flex flex-col sm:flex-row items-start sm:items-center gap-8">
            {/*
              ─── PROFİL FOTOĞRAFI ───
              data.json → profileImage alanından okunur.
              Öğrenciler kendi fotoğraf URL'lerini buraya koyabilir.
            */}
            <div className="relative shrink-0">
              {/* Fotoğrafın arkasındaki dekoratif halka */}
              <div className="absolute -inset-2 rounded-full border border-accent/30" />
              <div className="absolute -inset-4 rounded-full border border-accent/10" />
              <Image
                src={data.profileImage}
                alt={`${data.name} ${data.surname} profil fotoğrafı`}
                width={140}
                height={140}
                className="rounded-full object-cover w-[140px] h-[140px] grayscale-[20%]"
                priority
              />
            </div>

            {/* İsim ve unvan */}
            <div>
              {/* ─── data.json → name ve surname ─── */}
              <h1 className="text-5xl font-light tracking-wide leading-tight">
                {data.name}
                <br />
                <span className="text-muted">{data.surname}</span>
              </h1>

              {/* ─── data.json → title ─── */}
              <p className="mt-3 text-lg text-muted font-light tracking-wide">
                {data.title}
              </p>

              {/* ─── data.json → location ─── */}
              <p className="mt-1.5 text-sm text-accent tracking-wide">
                📍 {data.location}
              </p>
            </div>
          </div>
        </section>

        <div className="divider max-w-3xl mx-auto" />

        {/* ════════════════════════════════════════════
            HAKKIMDA BÖLÜMÜ
            Kişisel tanıtım paragrafı.
            ════════════════════════════════════════════ */}
        <section id="about" className="max-w-3xl mx-auto px-6 py-20">
          <h2 className="text-xs uppercase tracking-[0.2em] text-accent mb-8">
            Hakkımda
          </h2>

          {/* ─── data.json → about ─── */}
          <p className="text-lg leading-relaxed text-foreground/80 font-light">
            {data.about}
          </p>
        </section>

        <div className="divider max-w-3xl mx-auto" />

        {/* ════════════════════════════════════════════
            YETENEKLER BÖLÜMÜ
            Kategorilere ayrılmış beceriler.
            ════════════════════════════════════════════ */}
        <section id="skills" className="max-w-3xl mx-auto px-6 py-20">
          <h2 className="text-xs uppercase tracking-[0.2em] text-accent mb-10">
            Yetenekler
          </h2>

          {/*
            ─── data.json → skills dizisi üzerinde döngü ───
            Her bir kategori ve o kategoriye ait beceriler
            listeleniyor. ".map()" ile dizi elemanları render edilir.
          */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
            {data.skills.map((group) => (
              <div key={group.category}>
                {/* Kategori başlığı */}
                <h3 className="text-sm font-medium mb-3 tracking-wide">
                  {group.category}
                </h3>

                {/* O kategorideki beceriler */}
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1.5 text-xs rounded-full bg-tag-bg text-tag-text tracking-wide"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="divider max-w-3xl mx-auto" />

        {/* ════════════════════════════════════════════
            PROJELER BÖLÜMÜ
            Geliştirilen projelerin listesi — görselli kartlar.
            ════════════════════════════════════════════ */}
        <section id="projects" className="max-w-3xl mx-auto px-6 py-20">
          <h2 className="text-xs uppercase tracking-[0.2em] text-accent mb-10">
            Projeler
          </h2>

          {/*
            ─── data.json → projects dizisi üzerinde döngü ───
            Her proje görselli bir kart olarak gösterilir.
            Görsel data.json → projects[i].image alanından gelir.
          */}
          <div className="space-y-10">
            {data.projects.map((project) => (
              <a
                key={project.title}
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block group"
              >
                <article className="rounded-2xl border border-border bg-card overflow-hidden hover:border-accent/50 transition-all duration-300">
                  {/*
                    ─── PROJE GÖRSELİ ───
                    data.json → projects[i].image alanından okunur.
                    Öğrenciler kendi proje ekran görüntülerini koyabilir.
                  */}
                  <div className="relative w-full h-48 bg-tag-bg overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={project.image}
                      alt={`${project.title} ekran görüntüsü`}
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                    />
                  </div>

                  {/* Proje detayları */}
                  <div className="p-6">
                    {/* Proje başlığı */}
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-base font-medium tracking-wide group-hover:text-foreground transition-colors">
                        {project.title}
                      </h3>

                      {/* Ok ikonu — hover'da sağa kayar */}
                      <span className="text-accent group-hover:translate-x-1 transition-transform duration-300">
                        →
                      </span>
                    </div>

                    {/* Proje açıklaması */}
                    <p className="text-sm text-muted leading-relaxed mb-4">
                      {project.description}
                    </p>

                    {/* Kullanılan teknolojiler */}
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 text-xs rounded-full bg-tag-bg text-tag-text"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </a>
            ))}
          </div>
        </section>

        <div className="divider max-w-3xl mx-auto" />

        {/* ════════════════════════════════════════════
            İLETİŞİM BÖLÜMÜ
            E-posta ve sosyal medya bağlantıları.
            Arka planda cross-hatch dekoratif pattern.
            ════════════════════════════════════════════ */}
        <section id="contact" className="relative max-w-3xl mx-auto px-6 py-20">
          {/*
            ─── DEKORATİF CROSS PATTERN ───
            İletişim bölümüne derinlik katan çapraz çizgi deseni.
          */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage: `
                linear-gradient(45deg, #78716c 1px, transparent 1px),
                linear-gradient(-45deg, #78716c 1px, transparent 1px)
              `,
              backgroundSize: "32px 32px",
            }}
          />

          <div className="relative">
            <h2 className="text-xs uppercase tracking-[0.2em] text-accent mb-8">
              İletişim
            </h2>

            {/* ─── data.json → contact.heading ─── */}
            <h3 className="text-3xl font-light tracking-wide mb-4">
              {data.contact.heading}
            </h3>

            {/* ─── data.json → contact.description ─── */}
            <p className="text-muted leading-relaxed mb-8 font-light">
              {data.contact.description}
            </p>

            {/* ─── data.json → email, github, linkedin ─── */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={`mailto:${data.email}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-border text-sm hover:border-foreground hover:bg-foreground hover:text-background transition-all duration-300"
              >
                ✉️ E-posta Gönder
              </a>
              <a
                href={data.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-border text-sm text-muted hover:border-foreground hover:text-foreground transition-all duration-300"
              >
                GitHub
              </a>
              <a
                href={data.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-border text-sm text-muted hover:border-foreground hover:text-foreground transition-all duration-300"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* ════════════════════════════════════════════
          FOOTER
          Sayfa altı — Telif hakkı bilgisi.
          ════════════════════════════════════════════ */}
      <footer className="border-t border-border">
        <div className="max-w-3xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-accent">
          <p>
            © {new Date().getFullYear()} {data.name} {data.surname}
          </p>
          <p className="tracking-wide">
            Kent Üniversitesi Üçüncü Binyıl Hatırası
          </p>
        </div>
      </footer>
    </>
  );
}
