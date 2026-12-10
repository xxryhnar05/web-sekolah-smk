'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
import { ExternalLink, FileImage, Loader2 } from 'lucide-react'

interface PpdbConfig {
  title: string
  short_text: string
  poster_url: string
}

export default function PpdbUserPage() {
  const [config, setConfig] = useState<PpdbConfig | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchPpdbConfig = async () => {
      try {
        const { data, error } = await supabase
          .from('ppdb_config')
          .select('*')
          .limit(1)
          .single()

        if (error && error.code !== 'PGRST116') throw error
        if (data) setConfig(data)
      } catch (err) {
        console.error('Gagal mengambil data PPDB:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchPpdbConfig()
  }, [])

  const background = (
    <div aria-hidden="true" className="vision-decoration">
      <span className="vision-orb vision-orb-top" />
      <span className="vision-orb vision-orb-bottom" />
      <span className="vision-dots vision-dots-top" />
      <span className="vision-dots vision-dots-bottom" />
    </div>
  )

  return (
    <div className="vision-page relative isolate min-h-screen overflow-hidden bg-gradient-to-br from-[#f7faff] via-white to-[#edf3ff] px-5 pt-18 pb-10 font-sans text-slate-700 antialiased sm:px-8 sm:pt-20 sm:pb-12 lg:px-12">
      {background}
      <main className="relative z-10 mx-auto w-full max-w-6xl px-1">
        <header className="mx-auto mb-16 max-w-6xl text-center sm:mb-20">
          <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#2149b5] sm:text-xs">
            Penerimaan Peserta Didik Baru
          </p>

          <h1
            className="text-4xl font-bold tracking-tight text-[#2149b5] sm:text-5xl lg:text-6xl"
            style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}
          >
            {config?.title || 'Informasi Penerimaan Peserta Didik Baru (PPDB)'}
          </h1>

          <p className="mx-auto mt-4 max-w-2xl whitespace-pre-line text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
            {loading
              ? 'Memuat informasi PPDB...'
              : config?.short_text ||
                'Selamat datang di Portal Resmi Penerimaan Peserta Didik Baru (PPDB). Kami membuka pendaftaran siswa baru untuk tahun ajaran mendatang. Silakan pelajari rincian alur pendaftaran, persyaratan, gelombang pendaftaran, serta kontak panitia melalui poster resmi di bawah ini.'}
          </p>
        </header>

        <section id="poster" className="mx-auto mt-14 max-w-4xl scroll-mt-28 sm:mt-16">
          <div className="mb-5 flex flex-col gap-3 border-b border-[#dce5f3] pb-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#3157a6]">
                Panduan pendaftaran
              </p>
              <h2 className="flex items-center gap-3 text-lg font-bold tracking-tight text-[#172b68] sm:text-2xl">
                Informasi &amp; Persyaratan PPDB
              </h2>
            </div>
            {!loading && config?.poster_url && (
              <a
                href={config.poster_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#2149b5] transition hover:text-[#173b99]"
              >
                Buka poster penuh
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
          </div>

          {loading ? (
            <div className="flex min-h-64 flex-col items-center justify-center rounded-2xl border border-[#dce5f3] bg-white/70">
              <Loader2 className="h-7 w-7 animate-spin text-[#2149b5]" />
              <p className="mt-3 text-sm text-slate-600">Memuat poster PPDB...</p>
            </div>
          ) : config?.poster_url ? (
            <div className="mx-auto w-fit max-w-full overflow-hidden rounded-2xl border border-[#dce5f3] bg-white/80 p-2 shadow-[0_18px_48px_rgba(37,65,120,0.12)] sm:p-4">
              <img
                src={config.poster_url}
                alt="Poster informasi dan persyaratan PPDB"
                className="block h-auto max-h-[1100px] w-auto max-w-full rounded-xl object-contain"
              />
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#cbd7ec] bg-white/70 px-6 py-16 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#d5e0f6] bg-[#edf3ff]">
                <FileImage className="h-8 w-8 text-[#2149b5]/70" />
              </div>
              <h3 className="mt-5 text-base font-semibold text-[#172b68]">
                Poster PPDB belum tersedia
              </h3>
              <p className="mt-2 max-w-md text-sm leading-6 text-slate-600">
                Poster detail informasi dan persyaratan PPDB belum diunggah oleh admin. Silakan kunjungi kembali halaman ini untuk mendapatkan informasi terbaru.
              </p>
            </div>
          )}
        </section>
      </main>
    </div>
  )
}
