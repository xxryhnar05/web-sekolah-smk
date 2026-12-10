'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
import {
  Loader2,
  Calendar,
  User,
  FileText,
  ArrowRight,
  ExternalLink,
  FileSpreadsheet,
} from 'lucide-react'

interface AgendaItem {
  id: string
  title: string
  author_name: string
  upload_date: string
  short_description: string
  pdf_url: string
}

export default function AgendaUserPage() {
  const [items, setItems] = useState<AgendaItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchAgenda = async () => {
      try {
        const { data, error } = await supabase
          .from('agenda')
          .select('*')
          .eq('is_active', true)
          .order('upload_date', { ascending: false })

        if (error) throw error
        setItems(data || [])
      } catch (err) {
        console.error('Gagal memuat agenda:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchAgenda()
  }, [])

  return (
    <div className="vision-page relative isolate min-h-screen overflow-hidden bg-gradient-to-br from-[#f7faff] via-white to-[#edf3ff] px-5 pt-18 pb-10 font-sans text-slate-700 antialiased sm:px-8 sm:pt-20 sm:pb-12 lg:px-12">
      <div aria-hidden="true" className="vision-decoration">
        <span className="vision-orb vision-orb-top" />
        <span className="vision-orb vision-orb-bottom" />
        <span className="vision-dots vision-dots-top" />
        <span className="vision-dots vision-dots-bottom" />
      </div>

      <main className="relative z-10 mx-auto w-full max-w-6xl px-1">
        <header className="mx-auto mb-16 max-w-6xl text-center sm:mb-20">
          <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#2149b5] sm:text-xs">
            Jadwal &amp; Kalender
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-[#171b25] sm:text-5xl lg:text-6xl" style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}>
            <span className="text-[#2149b5]">Agenda</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
            Unduh dan pelajari kalender akademik, jadwal kegiatan, serta informasi agenda sekolah terbaru.
          </p>
        </header>

        {loading ? (
          <div className="flex min-h-[300px] flex-col items-center justify-center text-slate-600">
            <Loader2 className="h-7 w-7 animate-spin text-[#2149b5]" />
            <p className="mt-3 text-sm font-medium">Memuat agenda sekolah...</p>
          </div>
        ) : items.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <a
                key={item.id}
                href={item.pdf_url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[#dce5f3] bg-white/90 shadow-[0_12px_32px_rgba(37,65,120,0.07)] transition duration-300 hover:-translate-y-1 hover:border-[#b9c9ed] hover:shadow-[0_20px_40px_rgba(37,65,120,0.13)]"
              >
                <div className="flex flex-1 flex-col gap-5 p-5 sm:p-6">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#d5e0f6] bg-[#edf3ff] text-[#2149b5] transition group-hover:border-[#b9c9ed] group-hover:bg-[#e2eaff]">
                      <FileSpreadsheet className="h-5 w-5" />
                    </span>
                    <span className="inline-flex rounded-full border border-[#d5e0f6] bg-[#f1f5ff] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#3157a6]">
                      Dokumen PDF
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    <h2 className="line-clamp-2 text-base font-bold leading-snug text-[#172b68] transition-colors group-hover:text-[#2149b5]">
                      {item.title}
                    </h2>
                    <p className="line-clamp-3 text-xs leading-relaxed text-slate-600">
                      {item.short_description}
                    </p>
                  </div>

                  <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-[#e2e9f5] pt-4 text-[11px] text-slate-600">
                    <span className="flex min-w-0 items-center gap-1.5 font-medium">
                      <User className="h-3.5 w-3.5 shrink-0 text-[#2149b5]" />
                      <span className="truncate">{item.author_name}</span>
                    </span>
                    <span className="flex shrink-0 items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-[#2149b5]" />
                      {new Date(item.upload_date).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </span>
                  </div>
                </div>

                <div className="border-t border-[#e2e9f5] px-5 py-4 sm:px-6">
                  <span className="flex items-center justify-center gap-2 rounded-xl border border-[#d5e0f6] bg-[#2149b5] px-4 py-2.5 text-xs font-bold text-white transition group-hover:border-[#173b99] group-hover:bg-[#173b99]">
                    <span>Buka &amp; baca dokumen</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    <ExternalLink className="h-3.5 w-3.5" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#cbd7ec] bg-white/70 py-16 text-center text-slate-600">
            <FileText className="mb-3 h-12 w-12 text-[#2149b5]/70" />
            <p className="text-sm font-medium">Belum ada agenda atau kalender yang dipublikasikan.</p>
          </div>
        )}
      </main>
    </div>
  )
}
