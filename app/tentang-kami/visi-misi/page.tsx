import { supabase } from "@/lib/supabaseClient";
import { normalizeMissionContent } from "@/lib/mission-content";

export const revalidate = 0;

export default async function VisiMisiPage() {
  const { data: profile } = await supabase
    .from("school_profiles")
    .select("vision, mission, motto, school_data")
    .limit(1)
    .single();

  const schoolData =
    (profile?.school_data as {
      nama_sekolah?: string;
      name?: string;
    }) || {};
  const schoolName =
    schoolData.nama_sekolah || schoolData.name || "Sekolah Kami";
  const mission = normalizeMissionContent(profile?.mission);
  const motto = profile?.motto?.trim();

  return (
    <section className="vision-page relative left-1/2 -my-16 min-h-screen w-screen -translate-x-1/2 overflow-hidden bg-gradient-to-br from-[#f7faff] via-white to-[#edf3ff] px-5 pt-18 pb-10 text-slate-700 sm:px-8 sm:pt-20 sm:pb-12 lg:px-12 md:-my-24">
      <div aria-hidden="true" className="vision-decoration">
        <span className="vision-orb vision-orb-top" />
        <span className="vision-orb vision-orb-bottom" />
        <span className="vision-dots vision-dots-top" />
        <span className="vision-dots vision-dots-bottom" />
      </div>

      <main className="relative z-10 mx-auto max-w-6xl">
        <header className="mb-16 text-center sm:mb-20">
          <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#2149b5] sm:text-xs">
            Tentang Kami
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-[#171b25] sm:text-4xl lg:text-5xl" style={{ fontFamily: "var(--font-montserrat), sans-serif" }}>
            Visi <span className="text-[#2149b5]">&amp; Misi</span>
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
            Arah dan nilai yang menjadi landasan {schoolName}.
          </p>
        </header>

        <div className="vision-list">
          <section className="vision-card">
            <p className="vision-label">01 <span>Visi Sekolah</span></p>
            {profile?.vision ? (
              <blockquote className="vision-quote">&ldquo;{profile.vision}&rdquo;</blockquote>
            ) : (
              <p className="vision-empty">Visi sekolah belum diisi di database.</p>
            )}
          </section>

          <section className="vision-card">
            <p className="vision-label">02 <span>Misi Sekolah</span></p>
            {mission ? (
              <blockquote className="vision-quote whitespace-pre-line">{mission}</blockquote>
            ) : (
              <p className="vision-empty">Misi sekolah belum diisi di database.</p>
            )}
          </section>

          <section className="vision-card">
            <p className="vision-label">03 <span>Motto Sekolah</span></p>
            {motto ? (
              <blockquote className="vision-quote">&ldquo;{motto}&rdquo;</blockquote>
            ) : (
              <p className="vision-empty">Motto sekolah belum diisi di database.</p>
            )}
          </section>
        </div>
      </main>
    </section>
  );
}
