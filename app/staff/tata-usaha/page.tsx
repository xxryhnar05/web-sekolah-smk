import { supabase } from "@/lib/supabaseClient";
import StaffDirectory, { type StaffDirectoryItem } from "@/component/staff-directory";

export const revalidate = 0;

export default async function TataUsahaPage() {
  const { data } = await supabase
    .from("staff")
    .select("id, name, nip, position, education, address, photo_url")
    .or("category.eq.tenaga_kependidikan,category.eq.tata_usaha,category.eq.tu")
    .order("order_index", { ascending: true });

  const staff: StaffDirectoryItem[] = (data || []).map((person) => {
    const details = [];

    if (person.nip && person.nip.trim() !== "" && person.nip !== "-") {
      details.push({ label: "NIP", value: person.nip });
    }

    if (person.education && person.education.trim() !== "") {
      details.push({ label: "Pendidikan", value: person.education });
    }

    if (person.address && person.address.trim() !== "") {
      details.push({ label: "Alamat", value: person.address });
    }

    return {
      id: person.id,
      name: person.name,
      position: person.position,
      photo_url: person.photo_url || null,
      details,
    };
  });

  return (
    <section className="vision-page relative left-1/2 -my-16 min-h-screen w-screen -translate-x-1/2 overflow-hidden bg-gradient-to-br from-[#f7faff] via-white to-[#edf3ff] px-5 pt-18 pb-10 text-slate-700 sm:px-8 sm:pt-20 sm:pb-12 lg:px-12 md:-my-24">
      <div aria-hidden="true" className="vision-decoration">
        <span className="vision-orb vision-orb-top" />
        <span className="vision-orb vision-orb-bottom" />
        <span className="vision-dots vision-dots-top" />
        <span className="vision-dots vision-dots-bottom" />
      </div>
      <div aria-hidden="true" className="teacher-decoration">
        <span className="teacher-ring teacher-ring-outer" />
        <span className="teacher-ring teacher-ring-inner" />
        <span className="teacher-diamond" />
      </div>
      <div className="relative z-10 mx-auto max-w-7xl">
      <header className="mb-12 text-center sm:mb-16">
        <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#2149b5] sm:text-xs">
          Tenaga Kependidikan
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-[#171b25] sm:text-5xl lg:text-6xl" style={{ fontFamily: "var(--font-montserrat), sans-serif" }}>
          Tata <span className="text-[#2149b5]">Usaha</span>
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
          Tim staf administrasi dan pelayanan yang mendukung kelancaran administrasi akademik sekolah.
        </p>
      </header>
      <StaffDirectory staff={staff} emptyMessage="Data tata usaha belum tersedia di database." layout="profile-cards" />
      </div>
    </section>
  );
}
