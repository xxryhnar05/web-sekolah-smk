import { supabase } from '@/lib/supabaseClient';

export const revalidate = 0;

interface StudentAffairItem {
  id: string;
  title: string;
  slug: string;
  content: string;
  order_index: number;
}

export default async function KesiswaanPage() {
  const { data: items } = await supabase
    .from('student_affairs')
    .select('id, title, slug, content, order_index')
    .eq('is_active', true)
    .order('order_index', { ascending: true });

  const affairList: StudentAffairItem[] = items || [];

  // Pencarian slug dengan mencakup variasi penulisan (case-insensitive & underscore/dash)
  const findItemBySlug = (targetSlug: string) =>
    affairList.find(
      (item) =>
        item.slug?.toLowerCase().replace(/_/g, '-') ===
        targetSlug.toLowerCase().replace(/_/g, '-')
    );

  const pengantar =
    findItemBySlug('pengantar') ||
    findItemBySlug('pengantar-program-kesiswaan') ||
    affairList.find((i) => i.order_index === 1);

  const programKesiswaan =
    findItemBySlug('program-kesiswaan') ||
    findItemBySlug('pilar-program-kesiswaan') ||
    affairList.find((i) => i.order_index === 2);

  // Parser handal untuk memisah daftar program kesiswaan dari teks paragraf Supabase
  const parseProgramList = (rawContent?: string) => {
    if (!rawContent) return [];

    return rawContent
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line.length > 0)
      // Membersihkan semua jenis simbol bullet point (•, â€¢, -, *, 1., dst)
      .map((line) => line.replace(/^([•â€¢\-*]|\d+\.)\s*/, '').trim())
      // Memastikan baris berisi format "Nama Program : Deskripsi"
      .filter((line) => line.includes(':'));
  };

  const programList = parseProgramList(programKesiswaan?.content);

  const shortenText = (text: string | undefined, maxWords: number) => {
    if (!text) return '';
    const words = text.trim().split(/\s+/);
    return words.length > maxWords
      ? `${words.slice(0, maxWords).join(' ')}…`
      : text;
  };

  return (
    <section className="vision-page relative left-1/2 -my-16 min-h-screen w-screen -translate-x-1/2 overflow-hidden bg-gradient-to-br from-[#f7faff] via-white to-[#edf3ff] px-5 pt-18 pb-10 text-slate-700 sm:px-8 sm:pt-20 sm:pb-12 lg:px-12 md:-my-24">
      <div aria-hidden="true" className="vision-decoration">
        <span className="vision-orb vision-orb-top" />
        <span className="vision-orb vision-orb-bottom" />
        <span className="vision-dots vision-dots-top" />
        <span className="vision-dots vision-dots-bottom" />
      </div>
      <div className="management-page-content relative z-10 mx-auto max-w-6xl px-1 sm:px-0">
      <header className="mb-12 text-center sm:mb-16">
        <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#2149b5] sm:text-xs">
          Pengembangan Siswa
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-[#171b25] sm:text-5xl lg:text-6xl" style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}>
          Bidang <span className="text-[#2149b5]">Kesiswaan</span>
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
          {shortenText(pengantar?.content || 'Membimbing, mengembangkan bakat, serta membina karakter dan kedisiplinan siswa menuju generasi yang unggul dan berakhlak mulia.', 22)}
        </p>
      </header>

      <div className="mx-auto max-w-4xl">
        <section className="py-8 sm:py-10">
          <div className="mb-6">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#3157a6]">Pengembangan &amp; Pembinaan</p>
            <h2 className="text-2xl font-bold tracking-tight text-[#172b68] sm:text-3xl">
              {programKesiswaan?.title || 'Program Kesiswaan'}
            </h2>
          </div>

          {programList.length > 0 ? (
            <ul className="divide-y divide-[#e2e9f5] border-y border-[#dce5f3]">
              {programList.map((item, idx) => {
                const [title, ...descParts] = item.split(':');
                const description = descParts.join(':');

                return (
                  <li key={`${idx}-${title}`} className="management-reveal-item grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 py-5 sm:grid-cols-[3rem_minmax(0,1fr)] sm:gap-4">
                    <span className="pt-1 font-mono text-xs tracking-widest text-[#3157a6]">{String(idx + 1).padStart(2, '0')}</span>
                    <div className="text-sm leading-7 text-slate-600 sm:text-base">
                      <strong className="font-semibold text-[#172b68]">{title.trim()}</strong>
                      {description && <span>: {description.trim()}</span>}
                    </div>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="border-y border-[#dce5f3] py-6 text-sm text-slate-600">Program kesiswaan belum dikonfigurasi di database.</p>
          )}
        </section>
      </div>
      </div>
    </section>
  );
}
