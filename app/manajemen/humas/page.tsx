const services = [
  { title: 'Kemitraan Perguruan Tinggi & Industri', desc: 'Menjalin kerja sama kampus, beasiswa, serta pengenalan dunia kerja.' },
  { title: 'Komunikasi Wali Murid', desc: 'Menyampaikan informasi sekolah dan menyalurkan aspirasi orang tua.' },
  { title: 'Publikasi & Branding', desc: 'Mengelola media sosial, berita sekolah, dan dokumentasi kegiatan.' },
]

export default function HumasPage() {
  return (
    <section className="vision-page relative left-1/2 -my-16 min-h-screen w-screen -translate-x-1/2 overflow-hidden bg-gradient-to-br from-[#f7faff] via-white to-[#edf3ff] px-5 pt-18 pb-10 text-slate-700 sm:px-8 sm:pt-20 sm:pb-12 lg:px-12 md:-my-24">
      <div aria-hidden="true" className="vision-decoration">
        <span className="vision-orb vision-orb-top" />
        <span className="vision-orb vision-orb-bottom" />
        <span className="vision-dots vision-dots-top" />
        <span className="vision-dots vision-dots-bottom" />
      </div>
      <div className="management-page-content relative z-10 mx-auto max-w-6xl px-1 sm:px-0">
      <header className="mb-12 text-center sm:mb-16">
        <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#2149b5] sm:text-xs">
          Kemitraan &amp; Informasi
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-[#171b25] sm:text-5xl lg:text-6xl" style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}>
          Bidang Hubungan Masyarakat <span className="text-[#2149b5]">(Humas)</span>
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
          Menghubungkan sekolah dengan keluarga, mitra pendidikan, instansi, dan dunia industri.
        </p>
      </header>

      <div className="mx-auto max-w-4xl">
        <section className="border-y border-[#dce5f3] py-8 sm:py-10">
          <div className="max-w-2xl">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#3157a6]">Membangun Kepercayaan</p>
            <h2 className="text-2xl font-bold tracking-tight text-[#172b68] sm:text-3xl">Peran &amp; Fungsi Humas</h2>
            <p className="mt-4 text-sm leading-7 text-slate-700 sm:text-base sm:leading-8">
              Humas menjaga komunikasi yang terbuka, menyebarkan informasi secara akurat, dan membangun kerja sama untuk mendukung kemajuan sekolah.
            </p>
          </div>
        </section>

        <section className="py-8 sm:py-10">
          <div className="mb-6">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#3157a6]">Kolaborasi Sekolah</p>
            <h2 className="text-2xl font-bold tracking-tight text-[#172b68] sm:text-3xl">Fokus Kerja Sama &amp; Layanan</h2>
          </div>
          <ul className="divide-y divide-[#e2e9f5] border-y border-[#dce5f3]">
            {services.map((item, idx) => (
              <li key={item.title} className="management-reveal-item grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 py-5 sm:grid-cols-[3rem_minmax(0,1fr)] sm:gap-4">
                <span className="pt-1 font-mono text-xs tracking-widest text-[#3157a6]">{String(idx + 1).padStart(2, '0')}</span>
                <div className="text-sm leading-7 text-slate-600 sm:text-base">
                  <h3 className="font-semibold text-[#172b68]">{item.title}</h3>
                  <p className="mt-1">{item.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
      </div>
    </section>
  )
}
