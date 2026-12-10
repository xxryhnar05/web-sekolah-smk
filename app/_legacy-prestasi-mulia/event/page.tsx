'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { supabase } from '@/lib/supabaseClient'
import { Loader2, GraduationCap, User, Calendar, ImageIcon, ArrowRight } from 'lucide-react'

interface EventWisudaItem {
  id: string
  title: string
  author_name: string
  upload_date: string
  cover_image_url: string
  detail_images: string[]
}

export default function EventWisudaUserPage() {
  const [items, setItems] = useState<EventWisudaItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const { data, error } = await supabase
          .from('event_wisuda')
          .select('*')
          .eq('is_active', true)
          .order('upload_date', { ascending: false })

        if (error) throw error
        setItems(data || [])
      } catch (err) {
        console.error('Gagal memuat event wisuda:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchEvents()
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
            Dokumentasi &amp; Galeri Kegiatan
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-[#171b25] sm:text-5xl lg:text-6xl" style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}>
            <span className="text-[#2149b5]">Event Wisuda</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
            Arsip dokumentasi dan momen istimewa pelaksanaan wisuda purna siswa. Pilih event untuk melihat cerita dan galeri kegiatannya.
          </p>
        </header>

      {loading ? (
        <div className="flex min-h-[300px] flex-col items-center justify-center text-slate-600">
          <Loader2 className="h-7 w-7 animate-spin text-[#2149b5]" />
          <p className="mt-3 text-sm font-medium">Memuat momen wisuda...</p>
        </div>
      ) : items.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#dce5f3] bg-white/90 shadow-[0_12px_32px_rgba(37,65,120,0.07)] transition duration-300 hover:-translate-y-1 hover:border-[#b9c9ed] hover:shadow-[0_20px_40px_rgba(37,65,120,0.13)]"
            >
              <Link href={`/info-mutu/event/${item.id}`} className="relative block h-56 w-full overflow-hidden bg-[#eaf0fb]">
                <img
                  src={item.cover_image_url}
                  alt={item.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#172b68]/55 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-lg border border-white/70 bg-white/95 px-3 py-1.5 text-[11px] font-semibold text-[#2149b5] shadow-lg backdrop-blur-sm">
                  Lihat dokumentasi
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
                <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-lg border border-white/70 bg-white/95 px-2.5 py-1.5 text-[11px] font-semibold text-[#172b68] shadow-lg backdrop-blur-sm">
                  <ImageIcon className="h-3 w-3 text-[#2149b5]" /> {item.detail_images?.length || 0} foto
                </span>
              </Link>

              <div className="flex flex-1 flex-col justify-between gap-5 p-5">
                <Link href={`/info-mutu/event/${item.id}`}>
                  <h2 className="line-clamp-2 text-base font-bold leading-snug text-[#172b68] transition-colors group-hover:text-[#2149b5]">
                    {item.title}
                  </h2>
                </Link>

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
            </article>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#cbd7ec] bg-white/70 py-16 text-center text-slate-600">
          <GraduationCap className="mb-3 h-12 w-12 text-[#2149b5]/70" />
          <p className="text-sm font-medium">Belum ada dokumentasi wisuda yang diunggah.</p>
        </div>
      )}
      </main>
    </div>
  )
}
