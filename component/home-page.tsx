'use client'

import { useEffect, useState, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import mascot1 from '../public/maskot1.png'
import { supabase } from '@/lib/supabaseClient'
import {
  Users,
  Award,
  Calendar,
  ArrowRight,
  Loader2,
  School,
  MonitorCog,
  Handshake,
  GraduationCap,
  UserRound,
} from 'lucide-react'

// Interface Data
interface HomepageConfig {
  hero_title: string
  hero_subtitle: string
  hero_image_url: string
  stat_siswa: number
  stat_guru: number
  stat_staf: number
  stat_prestasi: number
  ppdb_banner_title: string
  ppdb_banner_desc: string
}

interface BeritaItem {
  id: string
  title: string
  image_url: string
  upload_date: string
  content: string
}

interface AlumniItem {
  id: string
  name: string
  graduation_year: string
  profession: string
  quote: string
}

interface GalleryItem {
  id: string
  title: string
  type: 'video' | 'image'
  url: string
}

// Helper Converter YouTube URL to Embed Iframe
function getYouTubeEmbedUrl(url: string) {
  if (!url) return ''

  const value = url.trim()
  const directId = value.match(/^[A-Za-z0-9_-]{11}$/)?.[0]
  if (directId) return `https://www.youtube.com/embed/${directId}`

  try {
    const parsed = new URL(value)
    const hostname = parsed.hostname.toLowerCase().replace(/^www\./, '')
    let videoId: string | null = null

    if (hostname === 'youtu.be') {
      videoId = parsed.pathname.split('/').filter(Boolean)[0] || null
    } else if (['youtube.com', 'm.youtube.com', 'youtube-nocookie.com'].includes(hostname)) {
      if (parsed.pathname === '/watch') {
        videoId = parsed.searchParams.get('v')
      } else {
        const [route, id] = parsed.pathname.split('/').filter(Boolean)
        if (['embed', 'shorts', 'live', 'v'].includes(route || '')) videoId = id || null
      }
    }

    return videoId && /^[A-Za-z0-9_-]{11}$/.test(videoId)
      ? `https://www.youtube.com/embed/${videoId}`
      : ''
  } catch {
    return ''
  }
}

// Komponen Counter Animasi Angka (0 ke Target)
function AnimatedCounter({ end, duration = 2000, suffix = '' }: { end: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const countRef = useRef<HTMLSpanElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.3 }
    )

    if (countRef.current) {
      observer.observe(countRef.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isVisible || !end) return

    let start = 0
    const increment = end / (duration / 16)
    const timer = setInterval(() => {
      start += increment
      if (start >= end) {
        setCount(end)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)

    return () => clearInterval(timer)
  }, [isVisible, end, duration])

  return (
    <span ref={countRef}>
      {count.toLocaleString('id-ID')}
      {suffix}
    </span>
  )
}

export default function HomePage() {
  const [config, setConfig] = useState<HomepageConfig | null>(null)
  const [beritaList, setBeritaList] = useState<BeritaItem[]>([])
  const [alumniList, setAlumniList] = useState<AlumniItem[]>([])
  const [galleryList, setGalleryList] = useState<GalleryItem[]>([])
  const [loading, setLoading] = useState(true)
  const [dataErrors, setDataErrors] = useState<string[]>([])
  const [programSectionVisible, setProgramSectionVisible] = useState(false)
  const programSectionRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const section = programSectionRef.current
    if (!section) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setProgramSectionVisible(true)
          observer.unobserve(section)
        }
      },
      { threshold: 0.16 }
    )

    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  // Fetch Semua Data Terintegrasi Database
  useEffect(() => {
    const fetchHomepageData = async () => {
      const requestController = new AbortController()
      const timeoutId = setTimeout(() => requestController.abort(), 15_000)

      try {
        setLoading(true)

        const [configResult, beritaResult, alumniResult, galleryResult] = await Promise.all([
          supabase
            .from('homepage_config')
            .select('*')
            .order('updated_at', { ascending: false, nullsFirst: false })
            .order('created_at', { ascending: false, nullsFirst: false })
            .limit(1)
            .abortSignal(requestController.signal)
            .maybeSingle(),
          supabase
            .from('berita')
            .select('id, title, image_url, upload_date, content')
            .eq('is_active', true)
            .order('upload_date', { ascending: false })
            .limit(3)
            .abortSignal(requestController.signal),
          supabase
            .from('alumni_testimonials')
            .select('id, name, graduation_year, profession, quote')
            .eq('is_active', true)
            .order('created_at', { ascending: false })
            .limit(3)
            .abortSignal(requestController.signal),
          supabase
            .from('gallery_items')
            .select('*')
            .order('created_at', { ascending: false, nullsFirst: false })
            .abortSignal(requestController.signal),
        ])

        const errors: string[] = []

        if (configResult.error) {
          console.error('Gagal memuat konfigurasi beranda:', configResult.error)
          errors.push('konfigurasi')
        } else if (configResult.data) {
          setConfig(configResult.data)
        }

        if (beritaResult.error) {
          console.error('Gagal memuat berita beranda:', beritaResult.error)
          errors.push('berita')
        } else {
          setBeritaList(beritaResult.data || [])
        }

        if (alumniResult.error) {
          console.error('Gagal memuat testimoni alumni:', alumniResult.error)
          errors.push('testimoni alumni')
        } else {
          setAlumniList(alumniResult.data || [])
        }

        if (galleryResult.error) {
          console.error('Gagal memuat galeri beranda:', galleryResult.error)
          errors.push('galeri')
        } else {
          setGalleryList(galleryResult.data || [])
        }

        setDataErrors(errors)
      } catch (err) {
        console.error('Gagal memuat data beranda:', err)
        setDataErrors(['koneksi ke database'])
      } finally {
        clearTimeout(timeoutId)
        setLoading(false)
      }
    }

    fetchHomepageData()
  }, [])

  // Program Unggulan
  const programUnggulan = [
    {
      title: 'Pendidikan Karakter & Religius',
      description: 'Pembentukan akhlakul karimah, pembiasaan ibadah harian, dan hafalan Al-Qur\'an.',
      icon: School,
    },
    {
      title: 'Berbasis Teknologi & Industri',
      description: 'Kurikulum berbasis keahlian praktis, laboratorium modern, dan kesiapan kerja nasional.',
      icon: MonitorCog,
    },
    {
      title: 'Ekstrakurikuler & Prestasi',
      description: 'Pengembangan minat bakat dalam bidang olahraga, seni, sains, dan robotika.',
      icon: Award,
    },
    {
      title: 'Program Kemitraan & Magang',
      description: 'Kerjasama dengan instansi pemerintah dan perusahaan swasta untuk penyaluran lulusan.',
      icon: Handshake,
    },
  ]

  // Pisahkan item video dan gambar
  const videoItem = galleryList.find((item) => item.type === 'video')
  const videoEmbedUrl = videoItem ? getYouTubeEmbedUrl(videoItem.url) : ''
  const imageItems = galleryList.filter((item) => item.type === 'image')
  return (
    <div className="home-page relative isolate min-h-screen overflow-hidden bg-white font-sans text-slate-700 antialiased selection:bg-amber-400/20 selection:text-slate-900">
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-20 bg-white" />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 bg-repeat opacity-[0.24]"
        style={{
          backgroundImage: "url('/batik-emas.png')",
          backgroundSize: '1200px auto',
          maskImage: 'linear-gradient(to bottom, black 0%, rgb(0 0 0 / 0.65) 28%, transparent 76%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 0%, rgb(0 0 0 / 0.65) 28%, transparent 76%)',
        }}
      />
      {dataErrors.length > 0 && (
        <div
          role="status"
          className="border-b border-amber-400/30 bg-amber-400/10 px-5 py-3 text-center text-xs text-amber-100"
        >
          Beberapa informasi beranda belum dapat dimuat. Silakan coba kembali nanti.
        </div>
      )}

      {/* 1. HERO BANNER / FOTO UTAMA PALING ATAS */}
      <section className="home-hero relative isolate flex min-h-[min(680px,calc(100svh-5rem))] items-center overflow-hidden">
        <div
          aria-hidden="true"
          className="hero-circle-shadow mascot-art-enter pointer-events-none absolute -bottom-[165px] -right-[155px] -z-10 h-[500px] w-[500px] rounded-full bg-[#13266c] sm:-bottom-[250px] sm:-right-[230px] sm:h-[690px] sm:w-[690px] lg:-bottom-[625px] lg:-right-[625px] lg:h-[1250px] lg:w-[1250px]"
        />
        <div aria-hidden="true" className="hero-circle-ornaments">
          <span className="hero-circle-orbit" />
          <span className="hero-circle-dot-grid" />
          <span className="hero-circle-orbit-dot hero-circle-orbit-dot-one" />
          <span className="hero-circle-orbit-dot hero-circle-orbit-dot-two" />
          <span className="hero-circle-orbit-dot hero-circle-orbit-dot-three" />
        </div>
        <div
          aria-hidden="true"
          className="hero-mascot-cluster pointer-events-none absolute bottom-0 right-[-2%] z-10 h-[560px] w-[620px]"
        >
          <svg className="mascot-art-enter absolute left-[95px] top-[48px] z-20 h-12 w-12 text-[#13266c]" viewBox="0 0 48 48" fill="currentColor">
            <path d="M24 0c2.6 13.8 6.2 17.4 24 24-17.8 6.6-21.4 10.2-24 24C21.4 34.2 17.8 30.6 0 24 17.8 17.4 21.4 13.8 24 0Z" />
          </svg>
          <svg aria-hidden="true" className="mascot-art-enter absolute right-[170px] top-[142px] z-20 h-7 w-7 text-[#91a8f3]" viewBox="0 0 48 48" fill="currentColor">
            <path d="M24 0c2.6 13.8 6.2 17.4 24 24-17.8 6.6-21.4 10.2-24 24C21.4 34.2 17.8 30.6 0 24 17.8 17.4 21.4 13.8 24 0Z" />
          </svg>
          <svg aria-hidden="true" className="mascot-art-enter absolute left-[30px] top-[250px] z-20 h-4 w-4 text-[#13266c]" viewBox="0 0 48 48" fill="currentColor">
            <path d="M24 0c2.6 13.8 6.2 17.4 24 24-17.8 6.6-21.4 10.2-24 24C21.4 34.2 17.8 30.6 0 24 17.8 17.4 21.4 13.8 24 0Z" />
          </svg>
          <svg aria-hidden="true" className="mascot-art-enter absolute right-[42px] top-[78px] z-20 h-7 w-7 text-[#6f89dc]" viewBox="0 0 48 48" fill="currentColor">
            <path d="M24 2c3.6 13.2 8.8 18.4 22 22-13.2 3.6-18.4 8.8-22 22C20.4 32.8 15.2 27.6 2 24 15.2 20.4 20.4 15.2 24 2Z" />
          </svg>
          <svg aria-hidden="true" className="mascot-art-enter absolute left-[205px] top-[210px] z-20 h-5 w-5 rotate-12 text-[#b4c3f4]" viewBox="0 0 48 48" fill="currentColor">
            <path d="M24 3 30 18 45 24 30 30 24 45 18 30 3 24 18 18Z" />
          </svg>
          <span aria-hidden="true" className="mascot-art-enter absolute left-[180px] top-[132px] z-20 h-2.5 w-2.5 rounded-full bg-[#8fa6ed]" />
          <span aria-hidden="true" className="mascot-art-enter absolute right-[120px] top-[235px] z-20 h-2 w-2 rounded-full bg-[#b4c3f4]" />
          <span aria-hidden="true" className="mascot-art-enter absolute left-[270px] top-[82px] z-20 h-1.5 w-1.5 rounded-full bg-[#13266c]" />
          <div className="mascot-enter-left absolute bottom-0 left-[8px] z-10 h-[520px] w-[400px] overflow-hidden">
            <div className="relative h-[590px] w-full">
              <Image
                src={mascot1}
                alt="Maskot sekolah menyapa"
                fill
                sizes="400px"
                className="object-contain object-bottom"
              />
            </div>
          </div>
          <div className="mascot-enter-right absolute bottom-0 right-[18px] z-20 h-[520px] w-[315px] overflow-hidden">
            <div className="relative h-[590px] w-full">
              <Image
                src="/maskot2.png"
                alt="Maskot sekolah memberi semangat"
                fill
                sizes="315px"
                className="object-contain object-bottom"
              />
            </div>
          </div>
        </div>
        <div className="home-hero-content relative z-20 mx-auto w-full max-w-7xl px-4 py-16 text-left sm:px-8 sm:py-20 lg:px-10">
          <div className="home-hero-copy mx-0 max-w-2xl space-y-4 sm:space-y-5 lg:max-w-[52%]">
            <h1 className="home-hero-title break-normal text-[clamp(2rem,5.2vw,4.75rem)] font-bold leading-[1.04] tracking-tight text-white" style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}>
              <span className="whitespace-nowrap">SMK</span>{' '}
              <span className="whitespace-nowrap">MUHAMMADIYAH</span>{' '}
              <span className="whitespace-nowrap">1</span>{' '}
              <span className="whitespace-nowrap">KOTA</span>{' '}
              <span className="whitespace-nowrap">MOJOKERTO</span>
            </h1>

            <p className="home-hero-description max-w-2xl text-base leading-7 text-slate-300">
              Mewujudkan Generasi Unggul, Berkarakter &amp; Berdaya Saing. Mendidik dengan hati, membentuk integritas moral, dan memfasilitasi setiap potensi siswa menuju masa depan yang gemilang.
            </p>

            <div className="home-hero-actions flex flex-wrap items-center justify-start gap-3 pt-1 sm:gap-4">
              <Link
                href="/ppdb"
                className="hero-cta ppdb-hero-button inline-flex items-center gap-2 rounded-xl bg-[#13266c] px-4 py-2.5 text-[11px] font-bold uppercase tracking-wide text-white sm:px-5 sm:text-xs"
              >
                <span>Pendaftaran PPDB</span>
              </Link>

              <Link
                href="/prestasi-mulia/berita"
                className="hero-cta hero-cta-secondary inline-flex items-center gap-2 rounded-xl border border-[#13266c]/20 bg-white/70 px-4 py-2.5 text-[11px] font-bold uppercase tracking-wide text-[#13266c] sm:px-5 sm:text-xs"
              >
                <span>Jelajahi Berita</span>
              </Link>
            </div>
          </div>

        </div>
      </section>

      <div className="relative isolate">
      {/* 2. PROGRAM UNGGULAN */}
      <section
        ref={programSectionRef}
        className={`program-reveal relative w-full overflow-hidden px-4 pb-8 pt-10 sm:px-8 sm:pb-10 sm:pt-12 lg:px-12${programSectionVisible ? ' is-visible' : ''}`}
      >
        <div aria-hidden="true" className="program-orbit-art">
          <span className="program-orbit-soft" />
          <span className="program-orbit-outline" />
          <span className="program-orbit-solid" />
          <span className="program-orbit-dots" />
        </div>
        <div aria-hidden="true" className="program-right-art">
          <span className="program-right-soft" />
          <span className="program-right-outline" />
          <span className="program-right-dots" />
        </div>
        <div aria-hidden="true" className="program-bottom-art">
          <span className="program-bottom-left" />
          <span className="program-bottom-left-ring" />
          <span className="program-bottom-right" />
          <span className="program-bottom-right-dots" />
        </div>
        <div className="program-reveal-heading relative z-10 mb-12 mx-auto max-w-3xl space-y-4 text-center sm:mb-16">
          <p className="program-eyebrow inline-flex rounded-lg bg-[#13266c] px-4 py-2 text-[11px] font-bold uppercase tracking-wide text-white sm:text-xs">Keunggulan Kami</p>
          <h2 className="text-3xl font-bold tracking-tight text-[#171b25] sm:text-4xl lg:text-5xl" style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}>
            Program <span className="text-[#173a9b]">Unggulan</span> Sekolah
          </h2>
          <p className="mx-auto max-w-xl text-sm leading-7 text-slate-600 sm:text-base">
            Komitmen kami dalam memberikan kualitas pendidikan terbaik<br className="hidden sm:block" /> bagi setiap peserta didik.
          </p>
          <span aria-hidden="true" className="mx-auto block h-1 w-14 rounded-full bg-[#173a9b]" />
        </div>

        <div className="program-showcase relative z-10">
          <div className="program-activity-photo">
            <img
              src={imageItems[0]?.url || '/adapun.png'}
              alt={imageItems[0]?.title || 'Kegiatan siswa SMK Muhammadiyah 1 Kota Mojokerto'}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="program-grid grid grid-cols-1 gap-3 sm:grid-cols-2 lg:gap-4">
            {programUnggulan.map((prog, idx) => {
              const IconComp = prog.icon
              return (
                <div key={idx} className="program-card-reveal program-card">
                  <span aria-hidden="true" className="program-card-number">0{idx + 1}</span>
                  <div className="program-card-icon"><IconComp className="program-card-icon-svg" /></div>
                  <h3 className="program-card-title">{prog.title}</h3>
                  <p className="program-card-description">{prog.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 3. STATISTIK DENGAN ANIMASI COUNTER */}
      <section className="program-stats mb-8 w-full border-y border-[#dce3f1] bg-[#f1f5ff] px-4 py-7 sm:px-8 sm:py-9 lg:mb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
          <div className="grid grid-cols-2 gap-x-3 gap-y-8 text-center sm:grid-cols-4 sm:gap-6">
            <div className="program-stat space-y-2 rounded-2xl border border-[#dce3f1] bg-white px-3 py-5 shadow-sm sm:px-5">
                <h3 className="stat-value text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
                <span className="program-stat-icon"><Users /></span><AnimatedCounter end={config?.stat_siswa || 1250} suffix="+" />
              </h3>
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400 sm:text-xs">
                Siswa Aktif
              </p>
            </div>

            <div className="program-stat space-y-2 rounded-2xl border border-[#dce3f1] bg-white px-3 py-5 shadow-sm sm:px-5">
              <h3 className="stat-value text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
                <span className="program-stat-icon"><GraduationCap /></span><AnimatedCounter end={config?.stat_guru || 75} suffix="+" />
              </h3>
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400 sm:text-xs">
                Guru Pengajar
              </p>
            </div>

            <div className="program-stat space-y-2 rounded-2xl border border-[#dce3f1] bg-white px-3 py-5 shadow-sm sm:px-5">
              <h3 className="stat-value text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
                <span className="program-stat-icon"><UserRound /></span><AnimatedCounter end={config?.stat_staf || 30} suffix="+" />
              </h3>
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400 sm:text-xs">
                Staf &amp; Karyawan
              </p>
            </div>

            <div className="program-stat space-y-2 rounded-2xl border border-[#dce3f1] bg-white px-3 py-5 shadow-sm sm:px-5">
              <h3 className="stat-value text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
                <span className="program-stat-icon"><Award /></span><AnimatedCounter end={config?.stat_prestasi || 180} suffix="+" />
              </h3>
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400 sm:text-xs">
                Penghargaan &amp; Juara
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. INFORMASI PENDAFTARAN (PPDB) */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-8 sm:py-10 lg:px-10">
        <div className="ppdb-banner relative flex flex-col gap-7 overflow-hidden rounded-3xl bg-gradient-to-br from-[#13266c] via-[#173a9b] to-[#3157b3] p-6 shadow-[0_18px_45px_rgba(19,38,108,0.18)] sm:p-8 lg:flex-row lg:items-center lg:justify-between lg:px-12 lg:py-10">
          <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full border-[36px] border-white/[0.07]" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 right-1/4 h-48 w-48 rounded-full bg-white/[0.06] blur-2xl" />
          <div className="relative z-10 max-w-2xl space-y-4">
            <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white sm:text-xs">
              Penerimaan Peserta Didik Baru (PPDB)
            </span>
            <h2 className="ppdb-title text-2xl font-bold leading-tight tracking-tight sm:text-3xl lg:text-4xl" style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}>
              {config?.ppdb_banner_title || 'Pendaftaran Siswa Baru Telah Dibuka!'}
            </h2>
            <p className="ppdb-description max-w-xl text-sm leading-7 sm:text-base">
              {config?.ppdb_banner_desc || 'Bergabunglah bersama kami dan jadilah bagian dari lingkungan belajar yang suportif, modern, dan berprestasi.'}
            </p>
          </div>
          <div className="relative z-10 shrink-0">
              <Link
                href="/ppdb"
              className="lower-ppdb-cta inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-xs font-bold text-[#13266c] shadow-sm transition hover:-translate-y-0.5 hover:bg-[#f1f5ff] sm:px-6 sm:py-3.5 sm:text-sm"
              >
                <span>Informasi Syarat &amp; Cara Daftar</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
          </div>
        </div>
      </section>

      {/* 5. DATA BERITA TERBARU */}
      <section className="news-section relative isolate w-full overflow-hidden bg-white py-12 sm:py-16 lg:py-20">
        <div aria-hidden="true" className="news-decoration">
          <span className="news-orb-left" />
          <span className="news-orb-right" />
          <span className="news-dots-top" />
          <span className="news-dots-bottom" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
        <div className="mb-8 flex flex-col justify-between gap-5 sm:mb-10 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#2149b5] sm:text-xs">
              Kabar Terbaru
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-[#171b25] sm:text-4xl lg:text-5xl" style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}>
              Berita &amp; <span className="text-[#2149b5]">Artikel Sekolah</span>
            </h2>
          </div>
          <Link
            href="/prestasi-mulia/berita"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-[#dce5fa] bg-white/90 px-4 py-2.5 text-xs font-semibold text-[#173a9b] shadow-sm transition hover:border-[#173a9b]/40 hover:bg-[#f5f7ff] sm:px-5 sm:text-sm"
          >
            <span>Lihat Semua Berita</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {loading ? (
          <div className="flex py-12 items-center justify-center text-slate-400">
            <Loader2 className="h-6 w-6 animate-spin text-[#13266c]" />
            <span className="ml-2 text-xs">Memuat berita...</span>
          </div>
        ) : beritaList.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {beritaList.slice(0, 3).map((item) => (
              <article
                key={item.id}
                className="news-card group flex flex-col overflow-hidden rounded-2xl border border-[#e8edf6] bg-white shadow-[0_10px_30px_rgba(23,39,82,0.07)] transition-all duration-300 hover:-translate-y-1 hover:border-[#cbd8f3] hover:shadow-[0_16px_36px_rgba(23,39,82,0.12)]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <img
                    src={item.image_url}
                    alt={item.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col space-y-4 p-5 sm:p-6">
                  <div>
                    <span className="mb-3 flex items-center gap-2 text-[11px] font-medium text-slate-500">
                      <Calendar className="h-4 w-4 text-[#3157b3]" />
                      {new Date(item.upload_date).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </span>
                    <h3 className="line-clamp-2 text-base font-bold leading-6 text-[#182033] transition-colors group-hover:text-[#3157b3] sm:text-[17px]">
                      {item.title}
                    </h3>
                    <p className="mt-3 line-clamp-3 text-[13px] leading-6 text-slate-600 sm:text-sm">
                      {item.content}
                    </p>
                  </div>

                  <Link
                    href={`/prestasi-mulia/berita/${item.id}`}
                    className="mt-auto flex items-center gap-2 pt-1 text-xs font-semibold text-[#173a9b] transition hover:gap-3 hover:text-[#3157b3] sm:text-sm"
                  >
                    <span>Baca Selengkapnya</span>
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="text-center py-10 text-xs text-slate-500 border border-dashed border-[#cbd5e1] rounded-2xl">
            Belum ada berita yang diterbitkan.
          </div>
        )}
        </div>
      </section>

      {/* 6. GALERI MOMEN KEGIATAN (1 VIDEO KIRI & GRID FOTO KANAN SESUAI FOTO) */}
      <section className="news-section relative isolate w-full overflow-hidden bg-white py-12 sm:py-16 lg:py-20">
        <div aria-hidden="true" className="news-decoration">
          <span className="news-orb-left" />
          <span className="news-orb-right" />
          <span className="news-dots-top" />
          <span className="news-dots-bottom" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
        <div className="mb-8 sm:mb-10">
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#2149b5] sm:text-xs">
            Dokumentasi
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-[#171b25] sm:text-4xl lg:text-5xl" style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}>
            Galeri Momen <span className="text-[#2149b5]">Kegiatan</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-3 sm:gap-4 lg:grid-cols-12 lg:gap-5">
          <div className="flex min-h-[260px] flex-col overflow-hidden rounded-2xl border border-[#dce3f1] bg-white shadow-sm sm:min-h-[340px] lg:col-span-7">
            {videoItem && videoEmbedUrl ? (
              <iframe
                src={videoEmbedUrl}
                title={videoItem.title || 'Video Kegiatan Sekolah'}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                className="h-full min-h-[260px] w-full border-0 sm:min-h-[340px] lg:min-h-[400px]"
              />
            ) : videoItem ? (
              <div className="flex min-h-[260px] flex-1 flex-col items-center justify-center gap-3 px-6 text-center text-sm text-slate-400 sm:min-h-[340px] lg:min-h-[400px]">
                <p>Format tautan video tidak dikenali.</p>
                <a className="text-[#13266c] underline underline-offset-4" href={videoItem.url} target="_blank" rel="noreferrer">
                  Buka video di YouTube
                </a>
              </div>
            ) : (
              <div className="flex min-h-[260px] flex-1 items-center justify-center text-sm text-slate-500 sm:min-h-[340px] lg:min-h-[400px]">
                Belum ada video kegiatan.
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3 lg:col-span-5">
            {imageItems.length > 0 ? imageItems.slice(0, 6).map((item, idx) => (
              <div
                key={item.id}
                className="group relative mx-1 aspect-[4/3] overflow-hidden rounded-xl border border-[#dce3f1] bg-white shadow-sm sm:mx-0"
              >
                <img
                  src={item.url}
                  alt={`Galeri Momen ${idx + 1}`}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
              </div>
            )) : (
              <div className="col-span-2 flex min-h-[260px] items-center justify-center rounded-xl border border-dashed border-[#cbd5e1] text-sm text-slate-500">
                Belum ada foto kegiatan.
              </div>
            )}
          </div>
        </div>
        </div>
      </section>

      {/* 7. KESAN & PESAN ALUMNI */}
      <section className="alumni-section relative isolate w-full overflow-hidden border-t border-[#dce3f1] bg-[#f1f5ff] py-12 sm:py-16 lg:py-20">
        <div aria-hidden="true" className="alumni-decoration">
          <span className="alumni-dots alumni-dots-left" />
          <span className="alumni-dots alumni-dots-right" />
          <span className="alumni-orb alumni-orb-top" />
          <span className="alumni-orb alumni-orb-bottom" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
          <div className="mb-8 space-y-3 text-center sm:mb-12">
            <p className="inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#2149b5] sm:text-xs">
              <span className="h-px w-8 bg-[#5978d1]" />Kisah Sukses<span className="h-px w-8 bg-[#5978d1]" />
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-[#171b25] sm:text-4xl lg:text-5xl" style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}>
              Kesan &amp; Pesan <span className="text-[#2149b5]">Alumni</span>
            </h2>
            <p className="mx-auto max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
              Berbagai pengalaman dan cerita inspiratif dari alumni SMK Muhammadiyah 1 Kota Mojokerto yang telah sukses di bidangnya.
            </p>
          </div>

          {alumniList.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
              {alumniList.slice(0, 3).map((alumni) => (
                <article key={alumni.id} className="alumni-card flex min-h-[24rem] flex-col rounded-3xl border border-white/80 bg-white/95 p-6 shadow-[0_12px_34px_rgba(23,39,82,0.08)] sm:p-7">
                  <span aria-hidden="true" className="alumni-open-quote">“</span>
                  <p className="flex-1 pb-6 text-sm italic leading-7 text-slate-700 sm:text-[15px]">
                    {alumni.quote}
                  </p>
                  <div className="flex items-center gap-4 border-t border-[#e1e8f6] pt-5">
                    <span aria-hidden="true" className="alumni-avatar"><UserRound className="h-7 w-7" /></span>
                    <div className="min-w-0">
                      <h4 className="truncate text-sm font-bold text-[#182033] sm:text-base">{alumni.name}</h4>
                      <p className="mt-1 text-sm font-semibold text-[#3157b3]">{alumni.graduation_year}</p>
                      <p className="mt-1 truncate text-xs text-slate-500 sm:text-sm">{alumni.profession}</p>
                    </div>
                    <span aria-hidden="true" className="alumni-close-quote">”</span>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="text-center py-10 text-xs text-slate-500 border border-dashed border-[#cbd5e1] rounded-2xl">
              Belum ada testimoni alumni yang ditampilkan.
            </div>
          )}
        </div>
      </section>

      {/* 8. LOKASI SEKOLAH */}
      <section className="w-full bg-white py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
          <div className="mb-8 space-y-3 text-center sm:mb-10">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#2149b5] sm:text-xs">
              Lokasi Kami
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-[#171b25] sm:text-4xl lg:text-5xl" style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}>
              Temukan Lokasi <span className="text-[#2149b5]">Sekolah</span>
            </h2>
            <p className="mx-auto max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
              GCCH+7G Surodinawan, Kota Mojokerto, Jawa Timur.
            </p>
          </div>
          <div className="overflow-hidden rounded-xl border border-[#dce3f1] bg-white shadow-sm">
            <iframe
              title="Peta lokasi sekolah di Kota Mojokerto"
              src="https://www.google.com/maps?q=GCCH%2B7G%20Surodinawan%2C%20Kota%20Mojokerto%2C%20Jawa%20Timur&output=embed"
              className="h-[320px] w-full border-0 sm:h-[420px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <div className="mt-4 text-center">
            <a
              href="https://www.google.com/maps/search/?api=1&query=GCCH%2B7G%20Surodinawan%2C%20Kota%20Mojokerto%2C%20Jawa%20Timur"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#13266c] transition hover:text-[#3157b3]"
            >
              Buka petunjuk arah di Google Maps <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>
      </div>
    </div>
  )
}
