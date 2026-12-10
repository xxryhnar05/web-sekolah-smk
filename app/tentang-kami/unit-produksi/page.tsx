import { supabase } from "@/lib/supabaseClient";

export const revalidate = 0;

interface ProductionUnitItem {
  id: string;
  title: string;
  image_url: string | null;
  created_at?: string;
}

export default async function UnitProduksiPage() {
  const { data: units } = await supabase
    .from("production_units")
    .select("id, title, image_url, created_at")
    .order("created_at", { ascending: false });

  const unitList: ProductionUnitItem[] = units || [];

  return (
    <section className="vision-page relative left-1/2 -my-16 min-h-screen w-screen -translate-x-1/2 overflow-hidden bg-gradient-to-br from-[#f7faff] via-white to-[#edf3ff] px-5 pt-18 pb-10 text-slate-700 sm:px-8 sm:pt-20 sm:pb-12 lg:px-12 md:-my-24">
      <div aria-hidden="true" className="vision-decoration">
        <span className="vision-orb vision-orb-top" />
        <span className="vision-orb vision-orb-bottom" />
        <span className="vision-dots vision-dots-top" />
        <span className="vision-dots vision-dots-bottom" />
      </div>
      <main className="relative z-10 mx-auto max-w-screen-2xl">
      <header className="mb-3 text-center sm:mb-4">
        <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#2149b5] sm:text-xs">
          Tentang Kami
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-[#171b25] sm:text-5xl lg:text-6xl" style={{ fontFamily: "var(--font-montserrat), sans-serif" }}>
          Unit Produksi <span className="text-[#2149b5]">&amp; Teaching Factory</span>
        </h1>
      </header>

      <p className="mx-auto mb-16 max-w-2xl text-center text-sm leading-relaxed text-slate-600 sm:mb-20 sm:text-base">
        Wadah kewirausahaan dan layanan jasa/produk berbasis kompetensi
        keahlian siswa yang dikelola secara profesional.
      </p>

      {/* Grid Layout Unit Produksi */}
      {unitList.length > 0 ? (
        <div className="production-unit-grid">
          {unitList.map((unit: ProductionUnitItem) => (
            <article key={unit.id} className="group flex flex-col">
              <div className="aspect-4/3 w-full overflow-hidden rounded-xl border border-[#dce5f3] bg-white shadow-[0_8px_24px_rgba(31,55,110,0.07)] transition-all duration-300 hover:border-[#9aafe0]">
                {unit.image_url ? (
                  <a
                    href={`https://wa.me/6287710335352?text=${encodeURIComponent(
                      `Saya tertarik dengan ${unit.title} tolong berikan informasi tersebut ya kak. Terima kasih!`,
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Hubungi WhatsApp untuk ${unit.title}`}
                    className="block h-full w-full cursor-pointer focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#3157d5]"
                  >
                    <img
                      src={unit.image_url}
                      alt={unit.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </a>
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-[#f3f6fc] p-6 text-slate-500">
                    <svg
                      className="h-12 w-12 stroke-1 text-slate-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.5"
                        d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
                      />
                    </svg>
                    <span className="mt-2 text-xs font-medium">
                      Gambar Belum Tersedia
                    </span>
                  </div>
                )}
              </div>
              <h3 className="mt-3 text-base font-semibold leading-snug text-[#172b68] transition-colors group-hover:text-[#3157a6]">
                {unit.title}
              </h3>
            </article>
          ))}
        </div>
      ) : (
        <div className="py-16 text-center text-slate-600 italic">
          Data unit produksi sekolah belum dimasukkan di database.
        </div>
      )}
      </main>
    </section>
  );
}
