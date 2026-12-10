'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'

interface SnbpSection {
  id: string
  title: string
  content: string
  content_type: 'paragraph' | 'bullet' | 'number'
  order_index: number
  is_active: boolean
}

export default function SnbpUserPage() {
  const [sections, setSections] = useState<SnbpSection[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchSections = async () => {
      const { data } = await supabase
        .from('snbp_sections')
        .select('*')
        .eq('is_active', true)
        .order('order_index', { ascending: true })

      if (data) setSections(data)
      setLoading(false)
    }
    fetchSections()
  }, [])

  // Turn SNBP portal addresses and URLs into active links.
  const renderFormattedText = (text: string) => {
    const urlRegex =
      /(https?:\/\/[^\s]+|snbp-snpmb\.bppp\.kemdikbud\.go\.id)/g
    const parts = text.split(urlRegex)

    return parts.map((part, i) => {
      if (
        part === 'snbp-snpmb.bppp.kemdikbud.go.id' ||
        part.startsWith('https://') ||
        part.startsWith('http://')
      ) {
        return (
          <a
            key={i}
            href={
              part.startsWith('http')
                ? part
                : `https://${part}`
            }
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[#2149b5] underline decoration-[#2149b5]/30 underline-offset-4 transition hover:text-[#173b99]"
          >
            {part}
          </a>
        )
      }
      return part
    })
  }

  const background = (
    <>
      <div aria-hidden="true" className="vision-decoration">
        <span className="vision-orb vision-orb-top" />
        <span className="vision-orb vision-orb-bottom" />
        <span className="vision-dots vision-dots-top" />
        <span className="vision-dots vision-dots-bottom" />
      </div>
    </>
  )

  return (
    <div className="vision-page relative isolate min-h-screen overflow-hidden bg-gradient-to-br from-[#f7faff] via-white to-[#edf3ff] px-5 pt-18 pb-10 font-sans text-slate-700 antialiased sm:px-8 sm:pt-20 sm:pb-12 lg:px-12">
      {background}
      <main className="relative z-10 mx-auto w-full max-w-6xl px-1">
        <div className="mx-auto max-w-6xl">
      <header className="mb-16 text-center sm:mb-20">
        <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#2149b5] sm:text-xs">
          Akademik &amp; Pembelajaran
        </p>
          <h1
            className="text-4xl font-bold tracking-tight text-[#171b25] sm:text-5xl lg:text-6xl"
            style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}
          >
            <span className="text-[#2149b5]">Seleksi Nasional Berdasarkan Prestasi</span>
          </h1>
        {loading && (
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
            Memuat informasi SNBP...
          </p>
        )}
        {!loading && (
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
            Informasi jalur Seleksi Nasional Berdasarkan Prestasi bagi calon mahasiswa.
          </p>
        )}
      </header>

      {loading ? (
        <div className="mx-auto max-w-3xl">
          <div className="h-24 animate-pulse border-y border-[#dce5f3] bg-white/70" />
        </div>
      ) : (
        <div className="mx-auto max-w-3xl">
          {sections.length > 0 ? (
            sections.map((sec, index) => {
              const points = sec.content
                .split('\n')
                .map((point) => point.trim())
                .filter(Boolean)

              return (
                <section
                  key={sec.id}
                  className="border-t border-[#dce5f3] py-8 first:border-t-0 first:pt-0 sm:py-10"
                >
                  <div className="mb-5">
                    <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#3157a6]">
                      Informasi SNBP &middot; {String(index + 1).padStart(2, '0')}
                    </p>
                    {sec.title && (
                      <h2 className="text-2xl font-bold tracking-tight text-[#172b68] sm:text-3xl">
                        {sec.title}
                      </h2>
                    )}
                  </div>

                  {sec.content_type === 'paragraph' && (
                    <p className="whitespace-pre-line text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
                      {renderFormattedText(sec.content)}
                    </p>
                  )}

                  {sec.content_type === 'bullet' && (
                    <ul className="divide-y divide-[#e2e9f5] border-y border-[#dce5f3]">
                      {points.map((point, pointIndex) => (
                        <li
                          key={`${sec.id}-${pointIndex}`}
                          className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 py-5 sm:grid-cols-[3rem_minmax(0,1fr)] sm:gap-4"
                        >
                          <span className="pt-1 font-mono text-xs tracking-widest text-[#3157a6]">
                            &bull;
                          </span>
                          <span className="text-sm leading-7 text-slate-600 sm:text-base">
                            {renderFormattedText(point)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {sec.content_type === 'number' && (
                    <ol className="divide-y divide-[#e2e9f5] border-y border-[#dce5f3]">
                      {points.map((point, pointIndex) => (
                        <li
                          key={`${sec.id}-${pointIndex}`}
                          className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 py-5 sm:grid-cols-[3rem_minmax(0,1fr)] sm:gap-4"
                        >
                          <span className="pt-1 font-mono text-xs tracking-widest text-[#3157a6]">
                            {String(pointIndex + 1).padStart(2, '0')}
                          </span>
                          <span className="text-sm leading-7 text-slate-600 sm:text-base">
                            {renderFormattedText(point)}
                          </span>
                        </li>
                      ))}
                    </ol>
                  )}
                </section>
              )
            })
          ) : (
            <p className="border-y border-[#dce5f3] py-6 text-sm text-slate-600">
              Informasi SNBP belum tersedia.
            </p>
          )}
        </div>
      )}
        </div>
      </main>
    </div>
  )
}
