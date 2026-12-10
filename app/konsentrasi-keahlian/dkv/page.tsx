'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
import { Palette } from 'lucide-react'
import PhotoCarousel from '../photo-carousel'
import CustomSectionsDisplay from '../custom-sections-display'
import type { CustomSection } from '@/lib/custom-sections'

interface MajorDKV {
  id: string
  code: string
  name: string
  head_of_major: string | null
  graduate_competency: string | null
  job_opportunities_text: string | null
  job_opportunities: string[] | null
  lab_facilities_list: string[] | null
  advantages_text: string | null
  advantages: string[] | null
  banner_urls: string[] | null
  banner_url: string | null
  custom_sections: CustomSection[] | null
}

export default function DkvUserPage() {
  const [major, setMajor] = useState<MajorDKV | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchDkv = async () => {
      const { data } = await supabase
        .from('majors')
        .select('*')
        .or('slug.eq.dkv,code.ilike.dkv')
        .maybeSingle()

      if (data) setMajor(data)
      setLoading(false)
    }

    fetchDkv()
  }, [])

  const pageClass = 'vision-page major-entry relative isolate min-h-screen overflow-hidden bg-gradient-to-br from-[#f7faff] via-white to-[#edf3ff] px-5 pt-18 pb-10 font-sans text-slate-700 antialiased sm:px-8 sm:pt-20 sm:pb-12 lg:px-12'
  const background = (
    <>
      <div aria-hidden="true" className="vision-decoration">
        <span className="vision-orb vision-orb-top" />
        <span className="vision-orb vision-orb-bottom" />
        <span className="vision-dots vision-dots-top" />
        <span className="vision-dots vision-dots-bottom" />
      </div>
      <div aria-hidden="true" className="dkv-decoration">
        <span className="dkv-shape dkv-circle" />
        <span className="dkv-shape dkv-ring" />
        <span className="dkv-shape dkv-diamond" />
        <span className="dkv-shape dkv-spark" />
        <span className="dkv-shape dkv-bars" />
      </div>
    </>
  )

  if (loading) {
    return (
      <div className={pageClass}>
        {background}
        <main className="relative z-10 mx-auto w-full max-w-6xl px-1 text-center text-sm text-slate-600">
          Memuat halaman DKV...
        </main>
      </div>
    )
  }

  if (!major) {
    return (
      <div className={pageClass}>
        {background}
        <main className="relative z-10 mx-auto w-full max-w-6xl px-1">
          <header className="major-entry-title mb-16 text-center sm:mb-20">
            <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#2149b5] sm:text-xs">
              Konsentrasi Keahlian
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-[#171b25] sm:text-5xl lg:text-6xl" style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}>
              <span className="text-[#2149b5]">Desain Komunikasi Visual (DKV)</span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
              <Palette className="mr-2 inline h-4 w-4 text-[#3157a6]" />Data konsentrasi keahlian ini belum tersedia.
            </p>
          </header>
        </main>
      </div>
    )
  }

  const banners = major.banner_urls?.length
    ? major.banner_urls
    : major.banner_url
      ? [major.banner_url]
      : []

  const numberedList = (items: string[]) => (
    <ul className="divide-y divide-[#e2e9f5] border-y border-[#dce5f3]">
      {items.map((item, index) => (
        <li key={`${index}-${item}`} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 py-5 sm:grid-cols-[3rem_minmax(0,1fr)] sm:gap-4">
          <span className="pt-1 font-mono text-xs tracking-widest text-[#3157a6]">{String(index + 1).padStart(2, '0')}</span>
          <span className="text-sm leading-7 text-slate-600 sm:text-base">{item}</span>
        </li>
      ))}
    </ul>
  )

  return (
    <div className={pageClass}>
      {background}
      <main className="relative z-10 mx-auto w-full max-w-6xl px-1">
        <div className="mx-auto max-w-6xl">
          <header className="major-entry-title mb-16 text-center sm:mb-20">
            <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#2149b5] sm:text-xs">
              Konsentrasi Keahlian
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-[#171b25] sm:text-5xl lg:text-6xl" style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}>
              <span className="text-[#2149b5]">{major.name || 'Desain Komunikasi Visual'}</span>
            </h1>
          </header>

          <div className="major-entry-gallery">
            <PhotoCarousel images={banners} title={major.name || 'DKV'} theme="light" />
          </div>

          <div className="major-entry-content mx-auto max-w-3xl">
            {(major.graduate_competency || major.head_of_major) && (
              <section className="py-8 sm:py-10">
                <div className="mb-6">
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#3157a6]">Profil Lulusan</p>
                  <h2 className="text-2xl font-bold tracking-tight text-[#172b68] sm:text-3xl">Kompetensi Lulusan</h2>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    <span className="font-medium text-[#2149b5]">{major.code || 'DKV'}</span>
                    {major.head_of_major && <><span className="mx-2 text-slate-400">·</span>Ketua Program Keahlian: {major.head_of_major}</>}
                  </p>
                </div>
                {major.graduate_competency && <p className="whitespace-pre-line text-sm leading-7 text-slate-600 sm:text-base">{major.graduate_competency}</p>}
              </section>
            )}

            {(major.job_opportunities_text || (major.job_opportunities && major.job_opportunities.length > 0)) && (
              <section className="border-t border-[#dce5f3] py-8 sm:py-10">
                <div className="mb-6">
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#3157a6]">Prospek Karier</p>
                  <h2 className="text-2xl font-bold tracking-tight text-[#172b68] sm:text-3xl">Lapangan Kerja</h2>
                </div>
                {major.job_opportunities_text ? (
                  <p className="whitespace-pre-line text-sm leading-7 text-slate-600 sm:text-base">{major.job_opportunities_text}</p>
                ) : major.job_opportunities ? numberedList(major.job_opportunities) : null}
              </section>
            )}

            {major.lab_facilities_list && major.lab_facilities_list.length > 0 && (
              <section className="border-t border-[#dce5f3] py-8 sm:py-10">
                <div className="mb-6">
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#3157a6]">Sarana Praktik</p>
                  <h2 className="text-2xl font-bold tracking-tight text-[#172b68] sm:text-3xl">Fasilitas Laboratorium</h2>
                </div>
                {numberedList(major.lab_facilities_list)}
              </section>
            )}

            {(major.advantages_text || (major.advantages && major.advantages.length > 0)) && (
              <section className="border-t border-[#dce5f3] py-8 sm:py-10">
                <div className="mb-6">
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#3157a6]">Mengapa DKV</p>
                  <h2 className="text-2xl font-bold tracking-tight text-[#172b68] sm:text-3xl">Keunggulan</h2>
                </div>
                {major.advantages_text ? (
                  <p className="whitespace-pre-line text-sm leading-7 text-slate-600 sm:text-base">{major.advantages_text}</p>
                ) : major.advantages ? numberedList(major.advantages) : null}
              </section>
            )}

            <CustomSectionsDisplay sections={major.custom_sections} theme="light" />
          </div>
        </div>
      </main>
    </div>
  )
}

