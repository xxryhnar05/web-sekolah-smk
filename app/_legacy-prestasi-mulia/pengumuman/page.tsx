'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { supabase } from '@/lib/supabaseClient'
import { Loader2, Bell, User, Calendar } from 'lucide-react'

interface PengumumanItem {
  id: string
  title: string
  author_name: string
  upload_date: string
  content: string
}

export default function PengumumanUserPage() {
  const [items, setItems] = useState<PengumumanItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchPengumuman = async () => {
      try {
        const { data, error } = await supabase
          .from('pengumuman')
          .select('*')
          .eq('is_active', true)
          .order('upload_date', { ascending: false })

        if (error) throw error
        setItems(data || [])
      } catch (err) {
        console.error('Gagal memuat pengumuman:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchPengumuman()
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
            Informasi &amp; Edaran Resmi
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-[#171b25] sm:text-5xl lg:text-6xl" style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}>
            <span className="text-[#2149b5]">Pengumuman Sekolah</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
            Dapatkan edaran resmi, pemberitahuan penting, dan pengumuman terbaru dari pihak sekolah.
          </p>
        </header>

      {loading ? (
        <div className="flex min-h-[300px] flex-col items-center justify-center text-slate-600">
          <Loader2 className="h-7 w-7 animate-spin text-[#2149b5]" />
          <p className="mt-3 text-sm font-medium">Memuat pengumuman...</p>
        </div>
      ) : items.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <Link
              key={item.id}
              href={`/info-mutu/pengumuman/${item.id}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#dce5f3] bg-white/90 shadow-[0_12px_32px_rgba(37,65,120,0.07)] transition duration-300 hover:-translate-y-1 hover:border-[#b9c9ed] hover:shadow-[0_20px_40px_rgba(37,65,120,0.13)]"
            >
              <div className="relative flex h-40 flex-col justify-between overflow-hidden bg-gradient-to-br from-[#edf3ff] via-[#f8faff] to-[#e4ecff] p-5">
                <div aria-hidden="true" className="pointer-events-none absolute -right-5 -top-8 h-36 w-36 rounded-full border border-[#3157a6]/15" />
                <div aria-hidden="true" className="pointer-events-none absolute -right-1 -top-4 h-28 w-28 rounded-full border border-[#3157a6]/15" />
                <span className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-[#d5e0f6] bg-white/80">
                  <Bell className="h-5 w-5 text-[#2149b5]" />
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                <div>
                  <h2 className="line-clamp-2 text-base font-bold leading-snug text-[#172b68] transition-colors group-hover:text-[#2149b5]">
                    {item.title}
                  </h2>
                  <p className="mt-2 line-clamp-3 text-xs leading-5 text-slate-600">
                    {item.content}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-3 border-t border-[#e2e9f5] pt-4 text-[11px] text-slate-600">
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
            </Link>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#cbd7ec] bg-white/70 py-16 text-center text-slate-600">
          <Bell className="mb-3 h-12 w-12 text-[#2149b5]/70" />
          <p className="text-sm font-medium">Belum ada pengumuman yang diterbitkan.</p>
        </div>
      )}
      </main>
    </div>
  )
}
