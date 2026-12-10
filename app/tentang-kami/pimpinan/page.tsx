import { supabase } from "@/lib/supabaseClient";
import { GraduationCap, IdCard, MapPin, Phone } from "lucide-react";

export const revalidate = 0;

interface StaffItem {
  id: string;
  name: string;
  position: string;
  photo_url: string | null;
  nip: string | null;
  phone?: string | null;
  address?: string | null;
  education?: string | null;
  bio?: string | null;
  order_index: number;
}

function ProfileFieldIcon({ label }: { label: string }) {
  const Icon = label === "NIP"
    ? IdCard
    : label === "Pendidikan"
      ? GraduationCap
      : label === "Telepon"
        ? Phone
        : MapPin;

  return <span className="leader-field-icon" aria-hidden="true"><Icon size={18} strokeWidth={2.3} /></span>;
}

export default async function PimpinanPage() {
  const { data: leaders } = await supabase
    .from("staff")
    .select(
      "id, name, position, photo_url, nip, phone, address, education, bio, order_index",
    )
    .eq("is_leadership", true)
    .order("order_index", { ascending: true });

  const staffList: StaffItem[] = leaders || [];

  return (
    <section className="vision-page relative left-1/2 -my-16 min-h-screen w-screen -translate-x-1/2 overflow-hidden bg-gradient-to-br from-[#f7faff] via-white to-[#edf3ff] px-5 pt-18 pb-10 text-slate-700 sm:px-8 sm:pt-20 sm:pb-12 lg:px-12 md:-my-24">
      <div aria-hidden="true" className="leader-decoration">
        <span className="leader-side-glow" />
        <span className="leader-side-ring" />
        <span className="leader-side-dots" />
        <span className="vision-orb vision-orb-top" />
        <span className="vision-orb vision-orb-bottom" />
        <span className="vision-dots vision-dots-top" />
        <span className="vision-dots vision-dots-bottom" />
      </div>
      <main className="relative z-10 mx-auto max-w-7xl px-1 sm:px-0">
      <header className="mb-3 text-center sm:mb-4">
        <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#2149b5] sm:text-xs">
          Struktur Organisasi
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-[#171b25] sm:text-5xl lg:text-6xl" style={{ fontFamily: "var(--font-montserrat), sans-serif" }}>
          Kepala Sekolah <span className="text-[#2149b5]">&amp; Wakil</span>
        </h1>
      </header>

      <p className="mx-auto mb-16 max-w-2xl text-center text-sm leading-relaxed text-slate-600 sm:mb-20 sm:text-base">
        Jajaran pimpinan sekolah yang bertanggung jawab atas pengelolaan
        manajemen dan kemajuan kualitas pendidikan.
      </p>

      {/* Grid Layout Pimpinan */}
      {staffList.length > 0 ? (
        <div className="leader-profile-grid mx-auto grid w-full max-w-7xl grid-cols-1 gap-6">
          {staffList.map((item: StaffItem) => {
            const profileFields = [
              { label: "NIP", value: item.nip },
              { label: "Pendidikan", value: item.education },
              { label: "Telepon", value: item.phone, href: item.phone ? `tel:${item.phone}` : undefined },
              { label: "Alamat", value: item.address },
            ];

            return (
            <article
              key={item.id}
              className="leader-card group grid w-full grid-cols-1 transition-transform duration-300 hover:-translate-y-1 sm:grid-cols-[minmax(150px,0.72fr)_minmax(0,1fr)]"
            >
              <div className="leader-photo relative aspect-[3/4] w-full overflow-hidden sm:aspect-auto">
                {item.photo_url ? (
                  <img
                    src={item.photo_url}
                    alt={item.name}
                    className="leader-photo-image mx-auto h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.015]"
                  />
                ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center p-6 text-slate-500">
                    <svg
                      className="h-16 w-16 stroke-1 text-slate-600"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
                      />
                    </svg>
                    <span className="mt-2 text-xs font-medium">
                      Foto Belum Tersedia
                    </span>
                  </div>
                )}
              </div>

              <div className="leader-details flex min-w-0 flex-col items-start px-5 py-6 text-left sm:px-6 sm:py-7">
                <div className="flex w-full flex-col items-start border-b border-[#e5ebf5] pb-4">
                <h3 className="line-clamp-2 text-lg font-bold leading-snug text-[#172b68] transition-colors group-hover:text-[#3157a6] sm:text-xl">
                  {item.name}
                </h3>
                <p className="mt-2 line-clamp-2 rounded-full bg-[#edf2ff] px-3 py-1 text-xs font-semibold text-[#2149b5] sm:text-sm">
                  {item.position}
                </p>
                </div>

                <dl className="mt-3 w-full space-y-2.5 text-xs sm:text-sm">
                  {profileFields.map((field) => (
                    <div key={field.label} className="leader-field-row flex min-w-0 items-center gap-3">
                      <ProfileFieldIcon label={field.label} />
                      <div className="min-w-0 flex-1">
                      <dt className="text-left text-[0.68rem] font-medium text-slate-500 sm:text-xs">{field.label}</dt>
                      <dd className="line-clamp-2 break-words text-left font-medium leading-snug text-slate-700" title={field.value || undefined}>
                        {field.value ? (
                          field.href ? (
                            <a href={field.href} className="transition-colors hover:text-[#3157a6]">{field.value}</a>
                          ) : field.value
                        ) : <span className="text-slate-700">—</span>}
                      </dd>
                      </div>
                    </div>
                  ))}
                </dl>

                {item.bio && (
                  <blockquote className="leader-bio mt-4 w-full border-t border-[#dce5f3] pt-4 text-left text-sm italic leading-relaxed text-slate-600">
                    <span className="line-clamp-3">&ldquo;{item.bio}&rdquo;</span>
                  </blockquote>
                )}
              </div>
            </article>
          )})}
        </div>
      ) : (
        /* Fallback Jika Data di Supabase Masih Kosong */
        <div className="py-16 text-center text-slate-600 italic">
          Data pimpinan sekolah belum dimasukkan di database.
        </div>
      )}
      </main>
    </section>
  );
}
