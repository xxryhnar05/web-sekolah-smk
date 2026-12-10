import { supabase } from "@/lib/supabaseClient";

export const revalidate = 0;

export default async function SambutanPage() {
  const { data: profile, error } = await supabase
    .from("school_profiles")
    .select(
      "welcome_speech, headmaster_name, headmaster_photo_url, school_data",
    )
    .order("updated_at", { ascending: false, nullsFirst: false })
    .limit(1)
    .maybeSingle();

  if (error) {
    throw new Error("Gagal memuat sambutan kepala sekolah.", { cause: error });
  }

  const schoolData = (profile?.school_data as Record<string, any>) || {};
  const schoolName = schoolData.nama_sekolah || schoolData.name || "Sekolah";
  const paragraphs = (profile?.welcome_speech || "")
    .split("\n")
    .map((paragraph: string) => paragraph.trim())
    .filter(Boolean);

  return (
    <section className="welcome-page relative left-1/2 -my-16 w-screen -translate-x-1/2 overflow-hidden bg-gradient-to-br from-[#f7faff] via-white to-[#edf3ff] px-5 pt-18 pb-8 text-slate-700 sm:px-8 sm:pt-20 sm:pb-10 lg:px-12 md:-my-24">
      <div aria-hidden="true" className="welcome-decoration">
        <span className="welcome-orb" />
        <span className="welcome-orb welcome-orb-bottom" />
        <span className="welcome-dots welcome-dots-top" />
        <span className="welcome-dots welcome-dots-bottom" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px]">
<header className="welcome-heading mb-16 text-center sm:mb-20">
          <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#2149b5] sm:text-xs">
            Sambutan Kepala Sekolah
          </p>
          <h1 className="welcome-title text-3xl font-bold tracking-tight text-[#171b25] sm:text-4xl lg:text-5xl" style={{ fontFamily: "var(--font-montserrat), sans-serif" }}>
            Sambutan <span className="text-[#2149b5]">Kepala Sekolah</span>
          </h1>
        </header>

        <div className="welcome-card grid items-stretch gap-5 lg:grid-cols-[minmax(300px,0.48fr)_minmax(0,1fr)] lg:gap-7">
          <aside className="welcome-profile flex flex-col gap-4">
            <div className="welcome-portrait relative overflow-hidden rounded-[1.5rem]">
              {profile?.headmaster_photo_url ? (
                <img
                  src={profile.headmaster_photo_url}
                  alt={profile.headmaster_name || "Kepala Sekolah"}
                  className="welcome-portrait-image block h-auto w-full rounded-[1.5rem] object-contain"
                />
              ) : (
                <div className="grid min-h-72 place-items-center rounded-[1.5rem] bg-white/50 text-[#7183b6]">
                  <div className="text-center">
                    <svg className="mx-auto h-16 w-16 stroke-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" /></svg>
                    <span className="mt-2 block text-sm">Foto belum tersedia</span>
                  </div>
                </div>
              )}
            </div>
            <div className="welcome-identity rounded-2xl px-6 py-5 shadow-[0_12px_30px_rgba(31,55,110,0.08)] sm:px-8 sm:py-6">
              <h2 className="text-xl font-bold leading-snug text-[#172b68] sm:text-2xl">{profile?.headmaster_name || "Nama Kepala Sekolah"}</h2>
              <p className="mt-1 text-sm font-medium text-slate-600">Kepala {schoolName}</p>
            </div>
          </aside>

          <article className="welcome-copy rounded-[1.5rem] border border-white/90 bg-white/90 px-6 py-8 shadow-[0_18px_45px_rgba(31,55,110,0.09)] sm:px-9 sm:py-9 lg:px-12 lg:py-8">
            {paragraphs.length ? (
              <div className="space-y-4 text-[0.98rem] leading-7 text-slate-600 sm:text-base">
                {paragraphs.map((paragraph: string, index: number) => {
                  const lower = paragraph.toLowerCase();
                  const isGreeting = lower.includes("assalamu") || lower.includes("wassalamu");
                  const isClosing = lower.includes("wassalamu");
                  const isOpening = index === 0 && lower.startsWith("bismillah");

                  return (
                    <p
                      key={`${index}-${paragraph.slice(0, 24)}`}
                      className={[
                        isGreeting ? "font-bold text-[#2149b5]" : "",
                        isOpening ? "italic text-slate-500" : "",
                        isClosing ? "pt-1 font-bold text-[#2149b5]" : "",
                      ].join(" ")}
                    >
                      {paragraph}
                    </p>
                  );
                })}
              </div>
            ) : (
              <p className="py-12 text-slate-500 italic">Teks sambutan kepala sekolah belum diisi.</p>
            )}
          </article>
        </div>
      </div>
    </section>
  );
}
