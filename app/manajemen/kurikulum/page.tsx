import { supabase } from '@/lib/supabaseClient';

export const revalidate = 0;

interface CurriculumItem {
  id: string;
  title: string;
  slug: string;
  content: string;
  order_index: number;
}

export default async function KurikulumPage() {
  const { data: items } = await supabase
    .from('curriculums')
    .select('id, title, slug, content, order_index')
    .eq('is_active', true)
    .order('order_index', { ascending: true });

  const curriculumList: CurriculumItem[] = items || [];

  // Pencarian slug dengan mencakup variasi penulisan (case-insensitive & underscore/dash)
  const findItemBySlug = (targetSlug: string) =>
    curriculumList.find(
      (item) =>
        item.slug?.toLowerCase().replace(/_/g, '-') ===
        targetSlug.toLowerCase().replace(/_/g, '-')
    );

  const pengantar =
    findItemBySlug('pengantar') ||
    curriculumList.find((i) => i.order_index === 1);

  const systemContent =
    findItemBySlug('kurikulum-diterapkan') ||
    findItemBySlug('kurikulum-yang-diterapkan') ||
    curriculumList.find((i) => i.order_index === 2);

  const sinkronisasi =
    findItemBySlug('sinkronisasi-industri') ||
    findItemBySlug('sinkronisasi-dengan-dunia-industri') ||
    curriculumList.find((i) => i.order_index === 3);

  const programKeahlian =
    findItemBySlug('program-keahlian') ||
    curriculumList.find((i) => i.order_index === 4);

  // Parser handal untuk memisah daftar jurusan/program keahlian dari teks paragraf Supabase
  const parseProgramList = (rawContent?: string) => {
    if (!rawContent) return [];

    return rawContent
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line.length > 0)
      // Membersihkan semua jenis simbol bullet point (•, â€¢, -, *, 1., dst)
      .map((line) => line.replace(/^([•â€¢\-*]|\d+\.)\s*/, '').trim())
      // Memastikan baris berisi format "Nama Jurusan : Deskripsi"
      .filter((line) => line.includes(':'));
  };

  const programList = parseProgramList(programKeahlian?.content);

  return (
    <section className="vision-page relative left-1/2 -my-16 min-h-screen w-screen -translate-x-1/2 overflow-hidden bg-gradient-to-br from-[#f7faff] via-white to-[#edf3ff] px-5 pt-18 pb-10 text-slate-700 sm:px-8 sm:pt-20 sm:pb-12 lg:px-12 md:-my-24">
      <div aria-hidden="true" className="vision-decoration">
        <span className="vision-orb vision-orb-top" />
        <span className="vision-orb vision-orb-bottom" />
        <span className="vision-dots vision-dots-top" />
        <span className="vision-dots vision-dots-bottom" />
      </div>
      <div className="management-page-content relative z-10 mx-auto max-w-6xl px-1 sm:px-0">
      <header className="mb-16 text-center sm:mb-20">
        <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#2149b5] sm:text-xs">
          Akademik &amp; Pembelajaran
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-[#171b25] sm:text-5xl lg:text-6xl" style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}>
          Bidang <span className="text-[#2149b5]">Kurikulum</span>
        </h1>
        <p className="mx-auto mt-4 max-w-2xl whitespace-pre-line text-sm leading-7 text-slate-600 sm:text-base">
          {pengantar?.content || 'Mewujudkan proses pembelajaran yang inovatif, berstandar tinggi, dan berfokus pada pengembangan potensi siswa secara utuh.'}
        </p>
      </header>

      <div className="curriculum-content mx-auto max-w-6xl">
        <section className={`curriculum-focus ${sinkronisasi ? "" : "curriculum-focus-single"}`}>
          <div className="curriculum-overview">
            <p className="curriculum-kicker">Arah Pembelajaran</p>
            <h2>{systemContent?.title || 'Sistem & Penerapan Kurikulum'}</h2>
            <p className="whitespace-pre-line">{systemContent?.content}</p>
          </div>

          {sinkronisasi && (
            <aside className="curriculum-sync">
              <span className="curriculum-sync-mark" aria-hidden="true">↗</span>
              <p className="curriculum-kicker">Kolaborasi Industri</p>
              <h3>{sinkronisasi.title}</h3>
              <p className="whitespace-pre-line">{sinkronisasi.content}</p>
            </aside>
          )}
        </section>

        <section className="curriculum-programs">
          <div className="curriculum-programs-heading">
            <div>
              <p className="curriculum-kicker">Program Keahlian</p>
              <h2>Kompetensi &amp; Keahlian Vokasi</h2>
            </div>
            {programList.length > 0 && (
              <span className="curriculum-program-count">
                {String(programList.length).padStart(2, '0')} Program
              </span>
            )}
          </div>

          {programList.length > 0 ? (
            <ul className="curriculum-program-grid">
              {programList.map((item, idx) => {
                const [title, ...descParts] = item.split(':');
                const description = descParts.join(':');

                return (
                  <li key={`${idx}-${title}`} className="curriculum-program-card management-reveal-item">
                    <span className="curriculum-program-number">{String(idx + 1).padStart(2, '0')}</span>
                    <div>
                      <h3>{title.trim()}</h3>
                      {description && <p>{description.trim()}</p>}
                    </div>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="curriculum-program-empty">Program keahlian belum dikonfigurasi di database.</p>
          )}
        </section>
      </div>
      </div>
    </section>
  );
}
