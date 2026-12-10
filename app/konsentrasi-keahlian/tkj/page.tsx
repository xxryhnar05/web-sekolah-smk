import { supabase } from '@/lib/supabaseClient'
import CustomSectionsDisplay from '../custom-sections-display'
import { parseCustomSections } from '@/lib/custom-sections'
import PhotoCarousel from '../photo-carousel'

export const revalidate = 0

export default async function TkjUserPage() {
  const { data: major } = await supabase
    .from('majors')
    .select('*')
    .or('slug.eq.tei,code.ilike.tei')
    .maybeSingle()

  const background = (
    <>
      <div aria-hidden="true" className="vision-decoration">
        <span className="vision-orb vision-orb-top" />
        <span className="vision-orb vision-orb-bottom" />
        <span className="vision-dots vision-dots-top" />
        <span className="vision-dots vision-dots-bottom" />
      </div>
    </>
  )

  if (!major) {
    return (
      <div className="vision-page major-entry relative isolate min-h-screen overflow-hidden bg-gradient-to-br from-[#f7faff] via-white to-[#edf3ff] px-5 pt-18 pb-10 font-sans text-slate-700 antialiased sm:px-8 sm:pt-20 sm:pb-12 lg:px-12">
        {background}
        <main className="relative z-10 mx-auto w-full max-w-6xl px-1">
          <div className="mx-auto max-w-6xl text-center">
            <header className="major-entry-title mb-16 sm:mb-20">
              <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#2149b5] sm:text-xs">
                Konsentrasi Keahlian
              </p>
              <h1 className="text-4xl font-bold tracking-tight text-[#171b25] sm:text-5xl lg:text-6xl" style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}>
                <span className="text-[#2149b5]">Teknik Komputer dan Jaringan</span>
              </h1>
              <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
                Data konsentrasi keahlian ini belum tersedia.
              </p>
            </header>
          </div>
        </main>
      </div>
    )
  }

  const bannerImages: string[] = major.banner_urls?.length
    ? major.banner_urls
    : major.banner_url
      ? [major.banner_url]
      : []
  const customSections = parseCustomSections(major.custom_sections)

  const numberedList = (items: string[]) => (
    <ul className="divide-y divide-[#e2e9f5] border-y border-[#dce5f3]">
      {items.map((item, index) => (
        <li
          key={`${index}-${item}`}
          className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 py-5 sm:grid-cols-[3rem_minmax(0,1fr)] sm:gap-4"
        >
          <span className="pt-1 font-mono text-xs tracking-widest text-[#3157a6]">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className="text-sm leading-7 text-slate-600 sm:text-base">
            {item}
          </span>
        </li>
      ))}
    </ul>
  )

  return (
    <div className="vision-page major-entry relative isolate min-h-screen overflow-hidden bg-gradient-to-br from-[#f7faff] via-white to-[#edf3ff] px-5 pt-18 pb-10 font-sans text-slate-700 antialiased sm:px-8 sm:pt-20 sm:pb-12 lg:px-12">
      {background}
      <main className="relative z-10 mx-auto w-full max-w-6xl px-1">
        <div className="mx-auto max-w-6xl">
          <header className="major-entry-title mb-16 text-center sm:mb-20">
            <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#2149b5] sm:text-xs">
              Konsentrasi Keahlian
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-[#171b25] sm:text-5xl lg:text-6xl" style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}>
              <span className="text-[#2149b5]">Teknik Komputer dan Jaringan</span>
            </h1>
          </header>

          <div className="major-entry-gallery">
            <PhotoCarousel images={bannerImages} title="TKJ" theme="light" />
          </div>

          <div className="major-entry-content mx-auto max-w-3xl">
            {(major.graduate_competency || major.head_of_major) && (
              <section className="py-8 sm:py-10">
                <div className="mb-6">
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#3157a6]">
                    Profil Lulusan
                  </p>
                  <h2 className="text-2xl font-bold tracking-tight text-[#172b68] sm:text-3xl">
                    Kompetensi Lulusan
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    <span className="font-medium text-[#2149b5]">TKJ</span>
                    {major.head_of_major && (
                      <>
                        <span className="mx-2 text-slate-400">·</span>
                        Ketua Program Keahlian: {major.head_of_major}
                      </>
                    )}
                  </p>
                </div>
                {major.graduate_competency && (
                  <p className="whitespace-pre-line text-sm leading-7 text-slate-600 sm:text-base">
                    {major.graduate_competency}
                  </p>
                )}
              </section>
            )}

            {major.job_opportunities && major.job_opportunities.length > 0 && (
              <section className="border-t border-[#dce5f3] py-8 sm:py-10">
                <div className="mb-6">
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#3157a6]">
                    Prospek Karier
                  </p>
                  <h2 className="text-2xl font-bold tracking-tight text-[#172b68] sm:text-3xl">
                    Lapangan Kerja
                  </h2>
                </div>
                {major.job_intro && (
                  <p className="mb-4 text-sm leading-7 text-slate-600 sm:text-base">
                    {major.job_intro}
                  </p>
                )}
                {numberedList(major.job_opportunities)}
              </section>
            )}

            {major.lab_facilities_list && major.lab_facilities_list.length > 0 && (
              <section className="border-t border-[#dce5f3] py-8 sm:py-10">
                <div className="mb-6">
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#3157a6]">
                    Sarana Praktik
                  </p>
                  <h2 className="text-2xl font-bold tracking-tight text-[#172b68] sm:text-3xl">
                    Fasilitas Laboratorium
                  </h2>
                </div>
                {numberedList(major.lab_facilities_list)}
              </section>
            )}

            {major.advantages && major.advantages.length > 0 && (
              <section className="border-t border-[#dce5f3] py-8 sm:py-10">
                <div className="mb-6">
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#3157a6]">
                    Mengapa TKJ
                  </p>
                  <h2 className="text-2xl font-bold tracking-tight text-[#172b68] sm:text-3xl">
                    Keunggulan
                  </h2>
                </div>
                {numberedList(major.advantages)}
              </section>
            )}

            <CustomSectionsDisplay sections={customSections} theme="light" />
          </div>
        </div>
      </main>
    </div>
  )
}
