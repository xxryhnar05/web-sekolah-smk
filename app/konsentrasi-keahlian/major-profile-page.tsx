'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
import PhotoCarousel from './photo-carousel'
import CustomSectionsDisplay from './custom-sections-display'
import type { CustomSection } from '@/lib/custom-sections'

type Major = {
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

const contentByCode: Record<string, Omit<Major, 'code' | 'name' | 'head_of_major' | 'banner_urls' | 'banner_url' | 'custom_sections'>> = {
  TBSM: {
    graduate_competency: 'Peserta didik mempelajari perawatan dan perbaikan sepeda motor, sistem mesin, kelistrikan, pemindah tenaga, serta teknologi sepeda motor terkini. Pembelajaran praktik membangun ketelitian, keselamatan kerja, pelayanan pelanggan, dan kemampuan mendiagnosis gangguan.',
    job_opportunities_text: 'Lulusan dapat berkarier di bidang servis dan perawatan sepeda motor, industri otomotif, maupun mengembangkan usaha mandiri.',
    job_opportunities: ['Mekanik sepeda motor', 'Teknisi servis dan perawatan', 'Service advisor', 'Teknisi pemeriksaan kendaraan', 'Wirausaha bengkel sepeda motor'],
    lab_facilities_list: ['Peralatan servis dan perawatan sepeda motor', 'Peralatan ukur dan pemeriksaan mesin', 'Peralatan sistem kelistrikan sepeda motor', 'Perlengkapan keselamatan kerja dan praktik'],
    advantages_text: 'Pembelajaran menggabungkan pemahaman teknologi otomotif dengan latihan praktik yang terarah agar peserta didik siap menghadapi kebutuhan dunia kerja.',
    advantages: ['Praktik perawatan dan perbaikan kendaraan', 'Pengenalan sistem mesin dan kelistrikan', 'Pembiasaan prosedur keselamatan kerja', 'Bekal pelayanan pelanggan dan kewirausahaan'],
  },
  DPB: {
    graduate_competency: 'Peserta didik mengembangkan kompetensi sesuai bidang DPB melalui pemahaman dasar keahlian, penggunaan peralatan kerja, penerapan prosedur keselamatan, serta proses perencanaan dan penyelesaian pekerjaan secara teliti dan bertanggung jawab.',
    job_opportunities_text: 'Kompetensi DPB menjadi bekal untuk memasuki dunia kerja sesuai bidang keahlian, melanjutkan pendidikan, atau merintis usaha secara mandiri.',
    job_opportunities: ['Staf atau asisten teknis sesuai bidang keahlian', 'Operator proses kerja atau produksi', 'Asisten pelaksana pekerjaan', 'Staf layanan bidang terkait', 'Wirausaha sesuai kompetensi'],
    lab_facilities_list: ['Peralatan praktik dasar sesuai bidang keahlian', 'Perangkat kerja dan alat ukur pendukung', 'Komputer dan perangkat lunak pembelajaran', 'Perlengkapan keselamatan dan kesehatan kerja'],
    advantages_text: 'Pembelajaran mengutamakan keterampilan praktik, ketelitian, disiplin, dan kemampuan menyelesaikan pekerjaan sesuai prosedur.',
    advantages: ['Kegiatan belajar berbasis praktik', 'Pembiasaan disiplin dan keselamatan kerja', 'Penguatan pemecahan masalah dan ketelitian', 'Bekal untuk bekerja maupun berwirausaha'],
  },
}

export default function MajorProfilePage({ code, slug, title }: { code: string; slug: string; title: string }) {
  const [major, setMajor] = useState<Major | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    const load = async () => {
      const { data } = await supabase.from('majors').select('*').or(`slug.eq.${slug},code.ilike.${code}`).maybeSingle()
      if (active) {
        setMajor(data)
        setLoading(false)
      }
    }
    void load()
    return () => { active = false }
  }, [code, slug])

  const pageClass = 'vision-page major-entry relative isolate min-h-screen overflow-hidden bg-gradient-to-br from-[#f7faff] via-white to-[#edf3ff] px-5 pt-18 pb-10 font-sans text-slate-700 antialiased sm:px-8 sm:pt-20 sm:pb-12 lg:px-12'
  const background = <div aria-hidden="true" className="vision-decoration"><span className="vision-orb vision-orb-top" /><span className="vision-orb vision-orb-bottom" /><span className="vision-dots vision-dots-top" /><span className="vision-dots vision-dots-bottom" /></div>

  if (loading) return <div className={pageClass}>{background}<main className="relative z-10 mx-auto max-w-6xl text-center text-sm">Memuat halaman {code}...</main></div>

  const defaults = contentByCode[code] ?? contentByCode.DPB
  const profile: Major = {
    code,
    name: title,
    head_of_major: major?.head_of_major ?? null,
    banner_url: major?.banner_url ?? null,
    banner_urls: major?.banner_urls?.length ? major.banner_urls : null,
    custom_sections: major?.custom_sections ?? null,
    ...defaults,
    ...major,
    graduate_competency: major?.graduate_competency || defaults.graduate_competency,
    job_opportunities_text: major?.job_opportunities_text || defaults.job_opportunities_text,
    job_opportunities: major?.job_opportunities?.length ? major.job_opportunities : defaults.job_opportunities,
    lab_facilities_list: major?.lab_facilities_list?.length ? major.lab_facilities_list : defaults.lab_facilities_list,
    advantages_text: major?.advantages_text || defaults.advantages_text,
    advantages: major?.advantages?.length ? major.advantages : defaults.advantages,
  }
  const banners = profile.banner_urls?.length ? profile.banner_urls : profile.banner_url ? [profile.banner_url] : []
  const list = (items: string[]) => <ul className="divide-y divide-[#e2e9f5] border-y border-[#dce5f3]">{items.map((item, index) => <li key={`${index}-${item}`} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 py-4"><span className="pt-1 font-mono text-xs tracking-widest text-[#3157a6]">{String(index + 1).padStart(2, '0')}</span><span className="text-sm leading-7 text-slate-700 sm:text-base">{item}</span></li>)}</ul>
  const section = (eyebrow: string, heading: string, body: string | null, items: string[] | null) => body || items?.length ? <section className="border-t border-[#dce5f3] py-8 sm:py-10"><div className="mb-6"><p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#3157a6]">{eyebrow}</p><h2 className="text-2xl font-bold tracking-tight text-[#172b68] sm:text-3xl">{heading}</h2></div>{body ? <p className="whitespace-pre-line text-sm leading-7 text-slate-700 sm:text-base">{body}</p> : items ? list(items) : null}</section> : null

  return <div className={pageClass}>{background}<main className="relative z-10 mx-auto w-full max-w-6xl px-1">
    <header className="major-entry-title mb-16 text-center sm:mb-20"><p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#2149b5] sm:text-xs">Konsentrasi Keahlian</p><h1 className="text-4xl font-bold tracking-tight text-[#2149b5] sm:text-5xl lg:text-6xl" style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}>{profile.name}</h1></header>
    <div className="major-entry-gallery"><PhotoCarousel images={banners} title={profile.name} theme="light" /></div>
    <div className="major-entry-content mx-auto max-w-3xl">
      <section className="py-8 sm:py-10"><div className="mb-6"><p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#3157a6]">Profil Lulusan</p><h2 className="text-2xl font-bold tracking-tight text-[#172b68] sm:text-3xl">Kompetensi Lulusan</h2><p className="mt-2 text-sm text-slate-600"><span className="font-medium text-[#2149b5]">{profile.code}</span>{profile.head_of_major && <> · Ketua Program Keahlian: {profile.head_of_major}</>}</p></div><p className="whitespace-pre-line text-sm leading-7 text-slate-700 sm:text-base">{profile.graduate_competency}</p></section>
      {section('Prospek Karier', 'Lapangan Kerja', profile.job_opportunities_text, profile.job_opportunities)}
      {section('Sarana Praktik', 'Fasilitas Laboratorium', null, profile.lab_facilities_list)}
      {section('Keunggulan', 'Keunggulan Program', profile.advantages_text, profile.advantages)}
      <CustomSectionsDisplay sections={profile.custom_sections} theme="light" />
    </div>
  </main></div>
}
