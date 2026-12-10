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
  Newspaper,
  ArrowRight,
} from 'lucide-react'

interface BeritaItem {
  id: string
  title: string
  image_url: string
  author_name: string
  upload_date: string
  content: string
}

interface RelatedBeritaItem {
  id: string
  title: string
  image_url: string
  author_name: string
  upload_date: string
}

export default function DetailBeritaPage() {
  const params = useParams()
  const router = useRouter()
  const id = params?.id as string

  const [item, setItem] = useState<BeritaItem | null>(null)
  const [otherNews, setOtherNews] = useState<RelatedBeritaItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!id) return

    const fetchDetailBerita = async () => {
      try {
        setLoading(true)
        const { data, error } = await supabase
          .from('berita')
          .select('*')
          .eq('id', id)
          .eq('is_active', true)
          .single()

        if (error) throw error
        setItem(data)

        const { data: relatedData, error: relatedError } = await supabase
          .from('berita')
          .select('id, title, image_url, author_name, upload_date')
          .eq('is_active', true)
          .neq('id', id)
          .order('upload_date', { ascending: false })
          .limit(4)

        if (relatedError) {
          console.error('Gagal memuat berita lainnya:', relatedError)
        } else {
          setOtherNews(relatedData || [])
        }
      } catch (err) {
        console.error('Gagal mengambil detail berita:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchDetailBerita()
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
        <p className="relative z-10 mt-3 text-sm font-medium">Memuat berita...</p>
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
        <Newspaper className="relative z-10 mb-3 h-12 w-12 text-[#2149b5]/75" />
        <h1 className="relative z-10 text-4xl font-bold tracking-tight text-[#2149b5] sm:text-5xl">Berita tidak ditemukan</h1>
        <p className="relative z-10 mt-2 text-sm text-slate-600">Artikel atau berita yang Anda cari tidak tersedia.</p>
        <Link
          href="/info-mutu/berita"
          className="relative z-10 mt-6 inline-flex items-center gap-2 rounded-xl border border-[#d5e0f6] bg-[#2149b5] px-5 py-2.5 text-xs font-bold text-white transition hover:border-[#173b99] hover:bg-[#173b99]"
        >
          <ArrowLeft className="h-4 w-4" /> Kembali ke Daftar Berita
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
              Kabar Sekolah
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
              src={item.image_url}
              alt={item.title}
              className="max-h-[600px] w-full rounded-xl object-cover"
            />
          </div>

          <section className="rounded-2xl border border-[#dce5f3] bg-white/85 p-5 shadow-[0_12px_32px_rgba(37,65,120,0.07)] sm:p-8">
            
            <div className="whitespace-pre-line text-sm leading-7 text-slate-700 sm:text-base sm:leading-8">
              {item.content}
            </div>
          </section>
        </article>

        {otherNews.length > 0 && (
          <section className="mt-14 border-t border-[#dce5f3] pt-9 sm:mt-16 sm:pt-11">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#3157a6]">
                  Temukan kabar lainnya
                </p>
                <h2
                  className="mt-2 flex items-center gap-2 text-xl font-bold text-[#172b68] sm:text-2xl"
                  style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}
                >
                  Berita Lainnya
                </h2>
              </div>
              <Link
                href="/info-mutu/berita"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#d5e0f6] bg-[#2149b5] px-3 py-2 text-xs font-semibold text-white transition hover:border-[#173b99] hover:bg-[#173b99]"
              >
                Lihat semua <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {otherNews.map((news) => (
                <Link
                  key={news.id}
                  href={`/info-mutu/berita/${news.id}`}
                  className="group flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#dce5f3] bg-white/90 shadow-[0_8px_24px_rgba(37,65,120,0.07)] transition duration-300 hover:-translate-y-1 hover:border-[#b9c9ed] hover:shadow-[0_12px_30px_rgba(37,65,120,0.12)]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#eaf0fb]">
                    <img
                      src={news.image_url}
                      alt={news.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#172b68]/45 via-transparent to-transparent" />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col justify-between gap-3 p-3 sm:p-4">
                    <div>
                      <h3 className="line-clamp-3 text-sm font-bold leading-5 text-[#172b68] transition group-hover:text-[#2149b5]">
                        {news.title}
                      </h3>
                      <p className="mt-1.5 line-clamp-1 text-[11px] text-slate-600">
                        Oleh {news.author_name}
                      </p>
                    </div>
                    <p className="flex items-center gap-1.5 border-t border-[#e2e9f5] pt-2.5 text-[10px] text-slate-600 sm:text-xs">
                      <Calendar className="h-3.5 w-3.5 shrink-0 text-[#2149b5]" />
                      {new Date(news.upload_date).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  )
}
