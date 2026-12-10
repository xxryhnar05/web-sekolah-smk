'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { supabase } from '@/lib/supabaseClient'
import {
  ArrowLeft,
  Calendar,
  User,
  Loader2,
  GraduationCap,
  ArrowRight,
  Maximize2,
  ImageIcon,
} from 'lucide-react'

interface EventWisudaItem {
  id: string
  title: string
  author_name: string
  upload_date: string
  cover_image_url: string
  detail_images: string[]
}

interface EventRelatedItem {
  id: string
  title: string
  author_name: string
  upload_date: string
  cover_image_url: string
  detail_images: string[]
}

export default function DetailEventWisudaPage() {
  const params = useParams()
  const router = useRouter()
  const id = params?.id as string

  const [item, setItem] = useState<EventWisudaItem | null>(null)
  const [otherEvents, setOtherEvents] = useState<EventRelatedItem[]>([])
  const [loading, setLoading] = useState(true)


  useEffect(() => {
    if (!id) return

    const fetchEvent = async () => {
      try {
        setLoading(true)

        const { data: wisudaData, error: wisudaError } = await supabase
          .from('event_wisuda')
          .select('*')
          .eq('id', id)
          .eq('is_active', true)
          .single()

        if (wisudaError) throw wisudaError
        setItem(wisudaData)

        const { data: relatedData, error: relatedError } = await supabase
          .from('event_wisuda')
          .select('id, title, author_name, upload_date, cover_image_url, detail_images')
          .eq('is_active', true)
          .neq('id', id)
          .order('upload_date', { ascending: false })
          .limit(4)

        if (relatedError) {
          console.error('Gagal memuat event wisuda lainnya:', relatedError)
        } else {
          setOtherEvents(relatedData || [])
        }
      } catch (err) {
        console.error('Gagal mengambil detail Event Wisuda:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchEvent()
  }, [id])

  if (loading) {
    return (
      <div className="vision-page relative isolate flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#f7faff] via-white to-[#edf3ff] px-5 font-sans text-slate-600">
        <div aria-hidden="true" className="vision-decoration">
          <span className="vision-orb vision-orb-top" />
          <span className="vision-orb vision-orb-bottom" />
          <span className="vision-dots vision-dots-top" />
          <span className="vision-dots vision-dots-bottom" />
        </div>
        <Loader2 className="relative z-10 h-8 w-8 animate-spin text-[#2149b5]" />
        <p className="relative z-10 mt-3 text-sm font-medium">Memuat dokumentasi wisuda...</p>
      </div>
    )
  }

  if (!item) {
    return (
      <div className="vision-page relative isolate flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#f7faff] via-white to-[#edf3ff] px-5 py-20 text-center font-sans text-slate-700">
        <div aria-hidden="true" className="vision-decoration">
          <span className="vision-orb vision-orb-top" />
          <span className="vision-orb vision-orb-bottom" />
          <span className="vision-dots vision-dots-top" />
          <span className="vision-dots vision-dots-bottom" />
        </div>
        <GraduationCap className="relative z-10 mb-3 h-12 w-12 text-[#2149b5]/75" />
        <h1 className="relative z-10 text-4xl font-bold tracking-tight text-[#2149b5] sm:text-5xl">Event Wisuda Tidak Ditemukan</h1>
        <p className="relative z-10 mt-2 text-sm text-slate-600">
          Dokumentasi wisuda yang Anda cari tidak tersedia atau telah disembunyikan.
        </p>
        <Link
          href="/info-mutu/event"
          className="relative z-10 mt-6 inline-flex items-center gap-2 rounded-xl border border-[#d5e0f6] bg-[#2149b5] px-5 py-2.5 text-xs font-bold text-white transition hover:border-[#173b99] hover:bg-[#173b99]"
        >
          <ArrowLeft className="h-4 w-4" /> Kembali ke Event Wisuda
        </Link>
      </div>
    )
  }

  return (
    <div className="vision-page relative isolate min-h-screen overflow-hidden bg-gradient-to-br from-[#f7faff] via-white to-[#edf3ff] px-5 pt-18 pb-10 font-sans text-slate-700 antialiased sm:px-8 sm:pt-20 sm:pb-12 lg:px-12">
      <div aria-hidden="true" className="vision-decoration">
        <span className="vision-orb vision-orb-top" />
        <span className="vision-orb vision-orb-bottom" />
        <span className="vision-dots vision-dots-top" />
        <span className="vision-dots vision-dots-bottom" />
      </div>

      <main className="relative z-10 mx-auto w-full max-w-6xl px-1">
        <article className="space-y-8">
          <header className="mx-auto max-w-5xl text-center">
            <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#2149b5] sm:text-xs">
              Dokumentasi Event
            </p>
            <div className="info-detail-title-row">
              <button
                onClick={() => router.back()}
                aria-label="Kembali"
                className="inline-flex items-center gap-2 rounded-xl border border-[#d5e0f6] bg-[#2149b5] px-2.5 py-2.5 text-xs font-semibold text-white transition hover:border-[#173b99] hover:bg-[#173b99] sm:px-4"
              >
                <ArrowLeft className="h-4 w-4 text-white" />
                <span>Kembali</span>
              </button>
              <h1
                className="break-words text-3xl font-bold leading-tight tracking-tight text-[#2149b5] sm:text-5xl lg:text-6xl"
                style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}
              >
                {item.title}
              </h1>
            </div>

            <div className="mt-5 flex flex-wrap justify-center gap-x-6 gap-y-3 border-t border-[#dce5f3] pt-4 text-xs font-medium text-slate-600">
                <span className="flex items-center gap-2">
                  <User className="h-4 w-4 text-[#2149b5]" />
                  Oleh: <strong className="text-[#172b68]">{item.author_name}</strong>
                </span>
                <span className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-[#2149b5]" />
                  Diterbitkan:
                  <strong className="text-[#172b68]">
                    {new Date(item.upload_date).toLocaleDateString('id-ID', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                    })}
                  </strong>
                </span>
            </div>

          </header>

          <div className="overflow-hidden rounded-2xl border border-[#dce5f3] bg-white/80 p-2 shadow-[0_18px_48px_rgba(37,65,120,0.12)] sm:p-3">
            <img
                src={item.cover_image_url}
                alt={item.title}
                className="max-h-[600px] w-full rounded-xl object-cover"
            />
          </div>

            {/* Galeri Foto Detail Wisuda */}
            {item.detail_images && item.detail_images.length > 0 && (
              <section className="mt-12 w-full border-t border-[#dce5f3] pt-9 sm:pt-11">
                <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#3157a6]">
                      Momen pilihan
                    </p>
                    <h2
                      className="mt-2 flex items-center gap-2 text-xl font-bold text-[#172b68] sm:text-2xl"
                      style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}
                    >
                      <GraduationCap className="h-5 w-5 text-[#2149b5]" />
                      Galeri Wisuda
                    </h2>
                  </div>
                  <span className="rounded-full border border-[#d5e0f6] bg-[#f1f5ff] px-3 py-1 text-xs font-semibold text-[#3157a6]">
                    {item.detail_images.length} foto
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {item.detail_images.map((img, idx) => (
                    <div
                      key={idx}
                      className="group relative overflow-hidden rounded-xl border border-[#dce5f3] bg-white/90 p-1.5 shadow-[0_8px_24px_rgba(37,65,120,0.07)] transition duration-300 hover:-translate-y-0.5 hover:border-[#b9c9ed] hover:shadow-[0_12px_30px_rgba(37,65,120,0.12)]"
                    >
                      <img
                        src={img}
                        alt={`Dokumentasi ${idx + 1}`}
                        className="aspect-[4/3] w-full rounded-lg object-cover transition duration-500 group-hover:scale-[1.03]"
                      />
                      <a
                        href={img}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="absolute bottom-3 right-3 rounded-lg bg-[#2149b5] p-2 text-white opacity-100 transition backdrop-blur-md hover:bg-[#173b99] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#3157a6] sm:opacity-0 sm:group-hover:opacity-100"
                        title="Buka Foto Penuh"
                        aria-label={`Buka foto dokumentasi ${idx + 1}`}
                      >
                        <Maximize2 className="h-4 w-4" />
                      </a>
                    </div>
                  ))}
                </div>
              </section>
            )}
        </article>

        <section className="mt-14 border-t border-[#dce5f3] pt-9 sm:mt-16 sm:pt-11">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#3157a6]">
                  Jelajahi event lainnya
                </p>
                <h2
                  className="mt-2 flex items-center gap-2 text-xl font-bold text-[#172b68] sm:text-2xl"
                  style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}
                >
                  Event Lainnya
                </h2>
              </div>
              <Link
                href="/info-mutu/event"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#d5e0f6] bg-[#2149b5] px-3 py-2 text-xs font-semibold text-white transition hover:border-[#173b99] hover:bg-[#173b99]"
              >
                Lihat semua <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {otherEvents.map((otherEvent) => (
                <Link
                  key={otherEvent.id}
                  href={`/info-mutu/event/${otherEvent.id}`}
                  className="group flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#dce5f3] bg-white/90 shadow-[0_8px_24px_rgba(37,65,120,0.07)] transition duration-300 hover:-translate-y-1 hover:border-[#b9c9ed] hover:shadow-[0_12px_30px_rgba(37,65,120,0.12)]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#eaf0fb]">
                    <img
                      src={otherEvent.cover_image_url}
                      alt={otherEvent.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-md bg-slate-950/85 px-1.5 py-1 text-[9px] font-semibold text-white">
                      <ImageIcon className="h-3 w-3 text-white" />
                      {otherEvent.detail_images?.length || 0} Foto
                    </span>
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col justify-between gap-3 p-3 sm:p-4">
                    <div>
                      <h3 className="line-clamp-4 text-sm font-bold leading-5 text-[#172b68] transition group-hover:text-[#2149b5] sm:text-base">
                        {otherEvent.title}
                      </h3>
                      <p className="mt-1.5 line-clamp-1 text-[11px] text-slate-600">
                        {otherEvent.author_name}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#e2e9f5] pt-2.5">
                      <p className="flex items-center gap-1.5 text-[10px] text-slate-600 sm:text-xs">
                        <Calendar className="h-3 w-3 shrink-0 text-[#2149b5]" />
                        {new Date(otherEvent.upload_date).toLocaleDateString('id-ID', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </p>
                      <span className="inline-flex shrink-0 items-center gap-1 text-[10px] font-semibold text-[#2149b5] transition group-hover:text-[#173b99] sm:text-xs">
                        Lihat <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
        </section>
      </main>
    </div>
  )
}
