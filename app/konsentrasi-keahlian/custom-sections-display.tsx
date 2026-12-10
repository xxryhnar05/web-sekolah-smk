import type { CustomSection } from '@/lib/custom-sections'

export default function CustomSectionsDisplay({
  sections,
  theme = 'dark',
}: {
  sections: CustomSection[] | null
  theme?: 'dark' | 'light'
}) {
  const visibleSections = sections?.filter(
    (section) => section.title.trim() && section.content.trim(),
  )

  if (!visibleSections?.length) return null
  const isLight = theme === 'light'

  return (
    <>
      {visibleSections.map((section) => {
        const points = section.content
          .split('\n')
          .map((point) => point.trim())
          .filter(Boolean)

        return (
          <section
            key={section.id}
            className={`border-t py-8 sm:py-10 ${isLight ? 'border-[#dce5f3]' : 'border-white/10'}`}
          >
            <div className="mb-5">
              <p className={`mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] ${isLight ? 'text-[#3157a6]' : 'text-amber-400/80'}`}>
                Informasi Tambahan
              </p>
              <h2 className={`text-2xl font-bold tracking-tight sm:text-3xl ${isLight ? 'text-[#172b68]' : 'text-white'}`}>
                {section.title}
              </h2>
            </div>

            {section.type === 'paragraph' ? (
              <p className={`whitespace-pre-line text-sm leading-7 sm:text-base ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                {section.content}
              </p>
            ) : section.type === 'bullet' ? (
              <ul className={`list-disc space-y-2 pl-5 text-sm leading-7 sm:text-base ${isLight ? 'text-slate-600 marker:text-[#3157d5]' : 'text-slate-400 marker:text-amber-400'}`}>
                {points.map((point, index) => (
                  <li key={`${section.id}-${index}`}>{point}</li>
                ))}
              </ul>
            ) : (
              <ol className={`list-decimal space-y-2 pl-5 text-sm leading-7 sm:text-base ${isLight ? 'text-slate-600 marker:text-[#3157d5]' : 'text-slate-400 marker:text-amber-400'}`}>
                {points.map((point, index) => (
                  <li key={`${section.id}-${index}`}>{point}</li>
                ))}
              </ol>
            )}
          </section>
        )
      })}
    </>
  )
}
