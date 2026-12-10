import { supabase } from "@/lib/supabaseClient";

export const revalidate = 0;

interface ExtracurricularItem {
  id: string;
  name: string;
  description: string | null;
  logo_url: string | null;
  schedule: string | null;
  supervisor: string | null;
}

export default async function EkstrakurikulerPage() {
  const { data: extras } = await supabase
    .from("extracurriculars")
    .select("id, name, description, logo_url, schedule, supervisor")
    .order("name", { ascending: true });

  const extraList: ExtracurricularItem[] = extras || [];

  return (
    <section className="vision-page relative left-1/2 -my-16 min-h-screen w-screen -translate-x-1/2 overflow-hidden bg-gradient-to-br from-[#f7faff] via-white to-[#edf3ff] px-5 py-10 text-slate-700 sm:px-8 sm:py-12 lg:px-12 md:-my-24">
      <div aria-hidden="true" className="vision-decoration">
        <span className="vision-orb vision-orb-top" />
        <span className="vision-orb vision-orb-bottom" />
        <span className="vision-dots vision-dots-top" />
        <span className="vision-dots vision-dots-bottom" />
      </div>
      <main className="relative z-10 mx-auto max-w-screen-2xl">
      <header className="mb-3 text-center sm:mb-4">
        <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#2149b5] sm:text-xs">
          Pengembangan Diri
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-[#171b25] sm:text-5xl lg:text-6xl" style={{ fontFamily: "var(--font-montserrat), sans-serif" }}>
          <span className="text-[#2149b5]">Ekstrakurikuler</span>
        </h1>
      </header>

      <p className="mx-auto mb-14 max-w-2xl text-center text-sm leading-relaxed text-slate-600 sm:mb-16 sm:text-base">
        Wadah pengembangan bakat, minat, kreativitas, serta potensi
        kepemimpinan siswa di luar kegiatan akademis.
      </p>

      {/* Grid Layout Ekstrakurikuler */}
      {extraList.length > 0 ? (
        <div className="production-unit-grid mt-16">
          {extraList.map((item: ExtracurricularItem) => (
              <article
                key={item.id}
                className="group mx-auto flex w-full max-w-[26rem] flex-col"
              >
                {/* Foto / Logo di Atas - Tanpa Card, Ukuran Seragam, Sudut Lengkung */}
                <div className="mb-6 aspect-4/3 w-full overflow-hidden rounded-xl border border-[#dce5f3] bg-white shadow-[0_8px_24px_rgba(31,55,110,0.06)]">
                  {item.logo_url ? (
                    <img
                      src={item.logo_url}
                      alt={item.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center">
                      <span className="text-6xl font-bold text-[#3157a6]/70 transition-colors group-hover:text-[#2149b5]">
                        {item.name.charAt(0)}
                      </span>
                    </div>
                  )}
                </div>

                {/* Konten Teks di Bawah */}
                <div className="flex flex-1 flex-col">
                  <h3 className="text-xl font-bold text-[#172b68] transition-colors group-hover:text-[#3157a6]">
                    {item.name}
                  </h3>

                  {item.schedule && (
                    <p className="mt-2 flex items-center gap-2 text-xs font-medium text-[#3157a6]">
                      <svg
                        className="h-4 w-4 shrink-0"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      {item.schedule}
                    </p>
                  )}

                  {/* Deskripsi */}
                  {item.description && (
                    <p className="mt-4 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  )}

                  {/* Pembina (Dorong ke bawah agar selalu sejajar) */}
                  {item.supervisor && (
                    <div className="mt-auto pt-6">
                      <p className="border-t border-[#dce5f3] pt-3 text-xs text-slate-500">
                        Pembina{" "}
                        <span className="text-slate-700">
                          &bull; {item.supervisor}
                        </span>
                      </p>
                    </div>
                  )}
                </div>
              </article>
          ))}
        </div>
      ) : (
        /* Fallback Jika Data di Supabase Masih Kosong */
        <div className="py-16 text-center text-slate-600 italic">
          Data ekstrakurikuler belum dimasukkan di database.
        </div>
      )}
      </main>
    </section>
  );
}
