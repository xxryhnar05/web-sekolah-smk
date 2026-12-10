'use client'

import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import { AlertCircle, CheckCircle2, ImageIcon, Loader2, Save, Upload, X } from 'lucide-react'
import { supabaseBrowser as supabase } from '@/lib/supabaseBrowserClient'
import CustomSectionsEditor from './custom-sections-editor'
import { parseCustomSections, type CustomSection } from '@/lib/custom-sections'

type MajorRow = {
  id: string
  name: string
  description: string | null
  head_of_major: string | null
  graduate_competency: string | null
  job_intro: string | null
  job_opportunities_text: string | null
  job_opportunities: string[] | null
  lab_facilities_list: string[] | null
  advantages_text: string | null
  advantages: string[] | null
  banner_urls: string[] | null
  banner_url: string | null
  custom_sections: CustomSection[] | null
}

const inputClass = 'w-full rounded-lg border border-[#dce5f3] bg-[#f8faff] px-3.5 py-2.5 text-sm text-[#1c2e70] placeholder:text-slate-400 focus:border-[#3157bd] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#3157bd]/10'
const areaClass = `${inputClass} min-h-32 leading-7`

const defaults: Record<string, { name: string; competency: string; career: string; jobs: string[]; facilities: string[]; advantages: string }> = {
  TBSM: {
    name: 'Teknik dan Bisnis Sepeda Motor (TBSM)',
    competency: 'Peserta didik mempelajari perawatan dan perbaikan sepeda motor, sistem mesin, kelistrikan, pemindah tenaga, serta teknologi sepeda motor terkini. Pembelajaran praktik membangun ketelitian, keselamatan kerja, pelayanan pelanggan, dan kemampuan mendiagnosis gangguan.',
    career: 'Lulusan dapat berkarier di bidang servis dan perawatan sepeda motor, industri otomotif, maupun mengembangkan usaha mandiri.',
    jobs: ['Mekanik sepeda motor', 'Teknisi servis dan perawatan', 'Service advisor', 'Teknisi pemeriksaan kendaraan', 'Wirausaha bengkel sepeda motor'],
    facilities: ['Peralatan servis dan perawatan sepeda motor', 'Peralatan ukur dan pemeriksaan mesin', 'Peralatan sistem kelistrikan sepeda motor', 'Perlengkapan keselamatan kerja dan praktik'],
    advantages: 'Pembelajaran menggabungkan pemahaman teknologi otomotif dengan latihan praktik yang terarah agar peserta didik siap menghadapi kebutuhan dunia kerja.',
  },
  DPB: {
    name: 'DPB',
    competency: 'Peserta didik mengembangkan kompetensi sesuai bidang DPB melalui pemahaman dasar keahlian, penggunaan peralatan kerja, penerapan prosedur keselamatan, serta proses perencanaan dan penyelesaian pekerjaan secara teliti dan bertanggung jawab.',
    career: 'Kompetensi DPB menjadi bekal untuk memasuki dunia kerja sesuai bidang keahlian, melanjutkan pendidikan, atau merintis usaha secara mandiri.',
    jobs: ['Staf atau asisten teknis sesuai bidang keahlian', 'Operator proses kerja atau produksi', 'Asisten pelaksana pekerjaan', 'Staf layanan bidang terkait', 'Wirausaha sesuai kompetensi'],
    facilities: ['Peralatan praktik dasar sesuai bidang keahlian', 'Perangkat kerja dan alat ukur pendukung', 'Komputer dan perangkat lunak pembelajaran', 'Perlengkapan keselamatan dan kesehatan kerja'],
    advantages: 'Pembelajaran mengutamakan keterampilan praktik, ketelitian, disiplin, dan kemampuan menyelesaikan pekerjaan sesuai prosedur.',
  },
}

export default function MajorAdminPage({ code, slug, title }: { code: string; slug: string; title: string }) {
  const router = useRouter()
  const preset = defaults[code]
  const [row, setRow] = useState<MajorRow | null>(null)
  const [name, setName] = useState(preset.name)
  const [head, setHead] = useState('')
  const [competency, setCompetency] = useState(preset.competency)
  const [career, setCareer] = useState(preset.career)
  const [jobs, setJobs] = useState(preset.jobs.join('\n'))
  const [facilities, setFacilities] = useState(preset.facilities.join('\n'))
  const [advantages, setAdvantages] = useState(preset.advantages)
  const [existingBanners, setExistingBanners] = useState<string[]>([])
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const [selectedPreviews, setSelectedPreviews] = useState<string[]>([])
  const previewsRef = useRef<string[]>([])
  const [uploading, setUploading] = useState(false)
  const [customSections, setCustomSections] = useState<CustomSection[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null)

  useEffect(() => {
    let active = true
    const load = async () => {
      const { data, error } = await supabase.from('majors').select('*').or(`slug.eq.${slug},code.ilike.${code}`).maybeSingle()
      if (!active) return
      if (error) setStatus({ type: 'error', message: `Gagal memuat data ${code}: ${error.message}` })
      if (data) {
        const saved = data as MajorRow
        setRow(saved)
        setName(saved.name || preset.name)
        setHead(saved.head_of_major || '')
        setCompetency(saved.graduate_competency || saved.description || preset.competency)
        setCareer(saved.job_opportunities_text || saved.job_intro || preset.career)
        setJobs((saved.job_opportunities?.length ? saved.job_opportunities : preset.jobs).join('\n'))
        setFacilities((saved.lab_facilities_list?.length ? saved.lab_facilities_list : preset.facilities).join('\n'))
        setAdvantages(saved.advantages_text || saved.advantages?.join('\n') || preset.advantages)
        setExistingBanners(saved.banner_urls?.length ? saved.banner_urls : saved.banner_url ? [saved.banner_url] : [])
        setCustomSections(parseCustomSections(saved.custom_sections))
      }
      setLoading(false)
    }
    void load()
    return () => { active = false }
  }, [code, slug, preset])

  useEffect(() => () => {
    previewsRef.current.forEach((preview) => URL.revokeObjectURL(preview))
  }, [])

  const handleBannerFilesChange = (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []).filter((file) => file.type.startsWith('image/'))
    const previews = files.map((file) => URL.createObjectURL(file))
    previewsRef.current = [...previewsRef.current, ...previews]
    setSelectedFiles((current) => [...current, ...files])
    setSelectedPreviews((current) => [...current, ...previews])
    event.target.value = ''
  }

  const handleRemoveSelectedFile = (index: number) => {
    const preview = selectedPreviews[index]
    if (preview) URL.revokeObjectURL(preview)
    previewsRef.current = previewsRef.current.filter((item) => item !== preview)
    setSelectedFiles((current) => current.filter((_, fileIndex) => fileIndex !== index))
    setSelectedPreviews((current) => current.filter((_, fileIndex) => fileIndex !== index))
  }

  const uploadBanner = async (file: File): Promise<string> => {
    const extension = file.name.split('.').pop()?.replace(/[^a-zA-Z0-9]/g, '') || 'jpg'
    const fileName = `${slug}-banner-${Date.now()}-${Math.random().toString(36).slice(2)}.${extension}`
    const filePath = `majors/${slug}/${fileName}`
    const { error } = await supabase.storage.from('school-media').upload(filePath, file, { upsert: true })
    if (error) throw new Error(`Gagal mengunggah ${file.name}: ${error.message}`)
    return supabase.storage.from('school-media').getPublicUrl(filePath).data.publicUrl
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSaving(true)
    setStatus(null)
    const points = (value: string) => value.split('\n').map((item) => item.trim()).filter(Boolean)
    try {
      setUploading(selectedFiles.length > 0)
      const uploadedBanners = await Promise.all(selectedFiles.map(uploadBanner))
      const bannerUrls = [...existingBanners, ...uploadedBanners]
      const payload = {
        code, name: name.trim(), slug,
        head_of_major: head.trim() || null,
        graduate_competency: competency.trim() || null,
        description: competency.trim() || null,
        job_intro: career.trim() || null,
        job_opportunities_text: career.trim() || null,
        job_opportunities: points(jobs),
        lab_facilities_list: points(facilities),
        advantages_text: advantages.trim() || null,
        advantages: points(advantages),
        banner_urls: bannerUrls.length ? bannerUrls : null,
        banner_url: bannerUrls[0] || null,
        custom_sections: customSections.filter((section) => section.title.trim()),
      }
      const result = row?.id
        ? await supabase.from('majors').update(payload).eq('id', row.id)
        : await supabase.from('majors').insert(payload)
      if (result.error) throw result.error
      selectedPreviews.forEach((preview) => URL.revokeObjectURL(preview))
      previewsRef.current = []
      setExistingBanners(bannerUrls)
      setSelectedFiles([])
      setSelectedPreviews([])
      setStatus({ type: 'success', message: `Data ${code} berhasil disimpan.` })
      router.refresh()
    } catch (error) {
      setStatus({ type: 'error', message: error instanceof Error ? error.message : `Gagal menyimpan data ${code}.` })
    } finally {
      setUploading(false)
      setSaving(false)
    }
  }

  if (loading) return <div className="flex min-h-80 items-center justify-center text-sm text-slate-500"><Loader2 className="mr-2 h-5 w-5 animate-spin text-[#3157bd]" />Memuat data {code}...</div>

  return <div className="mx-auto w-full max-w-5xl space-y-6 font-sans text-[#34435b]">
    <header className="rounded-2xl bg-[#1c2e70] px-6 py-7 text-white shadow-sm sm:px-8"><p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-blue-300">Konsentrasi Keahlian</p><h1 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">Kelola {title}</h1><p className="mt-2 text-sm leading-6 text-white/65">Perbarui profil, peluang kerja, fasilitas praktik, foto, dan sub-bab tambahan.</p></header>
    {status && <div role="status" className={`flex items-start gap-2 rounded-xl border px-4 py-3 text-sm ${status.type === 'success' ? 'border-emerald-200 bg-emerald-50 text-emerald-800' : 'border-red-200 bg-red-50 text-red-700'}`}>{status.type === 'success' ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" /> : <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />}{status.message}</div>}
    <form onSubmit={handleSubmit} className="space-y-6 rounded-2xl border border-[#dce5f3] bg-white p-5 shadow-sm sm:p-7">
      <div className="grid gap-5 sm:grid-cols-2"><label className="block text-sm font-medium">Nama jurusan<input required value={name} onChange={(event) => setName(event.target.value)} className={`${inputClass} mt-2`} /></label><label className="block text-sm font-medium">Ketua program keahlian<input value={head} onChange={(event) => setHead(event.target.value)} className={`${inputClass} mt-2`} placeholder="Nama ketua program" /></label></div>
      <label className="block text-sm font-medium">Kompetensi lulusan<textarea value={competency} onChange={(event) => setCompetency(event.target.value)} className={`${areaClass} mt-2`} /></label>
      <label className="block text-sm font-medium">Pengantar peluang karier<textarea value={career} onChange={(event) => setCareer(event.target.value)} className={`${areaClass} mt-2 min-h-24`} /></label>
      <div className="grid gap-5 sm:grid-cols-2"><label className="block text-sm font-medium">Daftar lapangan kerja <span className="font-normal text-slate-500">(satu poin per baris)</span><textarea value={jobs} onChange={(event) => setJobs(event.target.value)} className={`${areaClass} mt-2`} /></label><label className="block text-sm font-medium">Fasilitas praktik <span className="font-normal text-slate-500">(satu poin per baris)</span><textarea value={facilities} onChange={(event) => setFacilities(event.target.value)} className={`${areaClass} mt-2`} /></label></div>
      <label className="block text-sm font-medium">Keunggulan program<textarea value={advantages} onChange={(event) => setAdvantages(event.target.value)} className={`${areaClass} mt-2 min-h-24`} /></label>
      <section className="space-y-4 rounded-xl border border-[#dce5f3] bg-[#f8faff]/70 p-4 sm:p-5">
        <div><h2 className="text-sm font-semibold text-[#1c2e70]">Foto banner</h2><p className="mt-1 text-xs leading-5 text-slate-500">Pilih satu atau beberapa foto dari komputer. Foto akan diunggah saat Anda menyimpan perubahan.</p></div>
        <label className="flex min-h-28 cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-[#cfc9ba] bg-white px-4 py-5 text-center transition hover:border-[#3157bd] hover:bg-[#f4f7ff]">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#edf2ff] text-[#2149b5]"><Upload className="h-5 w-5" /></span>
          <span className="text-sm font-semibold text-[#34435b]">Pilih foto dari komputer</span><span className="text-xs text-slate-500">Format gambar, pilih beberapa file sekaligus</span>
          <input type="file" accept="image/*" multiple onChange={handleBannerFilesChange} className="sr-only" />
        </label>
        {(existingBanners.length > 0 || selectedFiles.length > 0) && <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {existingBanners.map((url) => <div key={url} className="relative overflow-hidden rounded-lg border border-[#dce5f3] bg-white"><img src={url} alt="Foto banner tersimpan" className="aspect-[4/3] w-full object-cover" /><button type="button" aria-label="Hapus foto tersimpan" onClick={() => setExistingBanners((current) => current.filter((item) => item !== url))} className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-slate-700 shadow hover:bg-red-50 hover:text-red-600"><X className="h-4 w-4" /></button><span className="flex items-center gap-1.5 px-2.5 py-2 text-[10px] text-slate-500"><ImageIcon className="h-3.5 w-3.5" />Tersimpan</span></div>)}
          {selectedFiles.map((file, index) => <div key={`${file.name}-${index}`} className="relative overflow-hidden rounded-lg border border-[#dce5f3] bg-white"><img src={selectedPreviews[index]} alt={`Pratinjau ${file.name}`} className="aspect-[4/3] w-full object-cover" /><button type="button" aria-label={`Hapus ${file.name}`} onClick={() => handleRemoveSelectedFile(index)} className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-slate-700 shadow hover:bg-red-50 hover:text-red-600"><X className="h-4 w-4" /></button><span className="block truncate px-2.5 py-2 text-[10px] text-slate-500">{file.name}</span></div>)}
        </div>}
      </section>
      <CustomSectionsEditor sections={customSections} onChange={setCustomSections} />
      <div className="flex justify-end border-t border-[#dce5f3] pt-5"><button type="submit" disabled={saving} className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#1c2e70] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#263a32] disabled:cursor-not-allowed disabled:opacity-60">{uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}{saving ? uploading ? 'Mengunggah foto...' : 'Menyimpan...' : 'Simpan Perubahan'}</button></div>
    </form>
  </div>
}
