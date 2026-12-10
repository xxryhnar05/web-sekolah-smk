import { supabase } from "@/lib/supabaseClient";

export const revalidate = 0;

interface SchoolIdentity {
  id: string;
  name: string;
  npsn: string;
  address: string;
  village: string | null;
  district: string | null;
  city: string | null;
  province: string | null;
  status: string | null;
  education_form: string | null;
  education_level: string | null;
  fostering_ministry: string | null;
  umbrella_organization: string | null;
  npyp: string | null;
  establishment_sk_number: string | null;
  establishment_sk_date: string | null;
  operational_sk_number: string | null;
  operational_sk_date: string | null;
  operational_sk_file_url: string | null;
  operational_sk_upload_date: string | null;
  accreditation: string | null;
  land_area: string | null;
  internet_access: string | null;
  electricity_source: string | null;
}

function formatDate(dateString: string | null) {
  if (!dateString) return "-";
  const date = new Date(dateString);
  return isNaN(date.getTime())
    ? dateString
    : date.toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
      });
}

export default async function DataSekolahPage() {
  const { data: school } = await supabase
    .from("school_identities")
    .select("*")
    .limit(1)
    .single();

  const data: SchoolIdentity | null = school;

  // Pemetaan label untuk tampilan antarmuka
  const schoolFields = [
    { label: "Nama Sekolah", value: data?.name },
    { label: "NPSN", value: data?.npsn },
    { label: "Alamat", value: data?.address },
    { label: "Desa/Kelurahan", value: data?.village },
    { label: "Kecamatan/Kota (LN)", value: data?.district },
    { label: "Kab.-Kota/Negara (LN)", value: data?.city },
    { label: "Propinsi/Luar Negeri (LN)", value: data?.province },
    { label: "Status Sekolah", value: data?.status },
    { label: "Bentuk Pendidikan", value: data?.education_form },
    { label: "Jenjang Pendidikan", value: data?.education_level },
    { label: "Kementerian Pembina", value: data?.fostering_ministry },
    { label: "Naungan", value: data?.umbrella_organization },
    { label: "NPYP", value: data?.npyp },
    { label: "No. SK. Pendirian", value: data?.establishment_sk_number },
    {
      label: "Tanggal SK. Pendirian",
      value: formatDate(data?.establishment_sk_date ?? null),
    },
    { label: "Nomor SK Operasional", value: data?.operational_sk_number },
    {
      label: "Tanggal SK Operasional",
      value: formatDate(data?.operational_sk_date ?? null),
    },
    {
      label: "File SK Operasional",
      value: data?.operational_sk_file_url ? (
        <a
          href={data.operational_sk_file_url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-[#2149b5] underline font-medium transition hover:text-[#3157d5]"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
          Unduh File SK
        </a>
      ) : (
        "-"
      ),
    },
    {
      label: "Tanggal Upload SK Op.",
      value: formatDate(data?.operational_sk_upload_date ?? null),
    },
    { label: "Akreditasi", value: data?.accreditation },
    { label: "Luas Tanah", value: data?.land_area },
    { label: "Akses Internet", value: data?.internet_access },
    { label: "Sumber Listrik", value: data?.electricity_source },
  ];

  const schoolFieldGroups = [
    {
      title: "Identitas",
      fields: schoolFields.filter(({ label }) =>
        ["Nama Sekolah", "NPSN", "Status Sekolah", "Bentuk Pendidikan", "Jenjang Pendidikan"].includes(label),
      ),
    },
    {
      title: "Lokasi",
      fields: schoolFields.filter(({ label }) =>
        ["Alamat", "Desa/Kelurahan", "Kecamatan/Kota (LN)", "Kab.-Kota/Negara (LN)", "Propinsi/Luar Negeri (LN)"].includes(label),
      ),
    },
    {
      title: "Legalitas & Akreditasi",
      fields: schoolFields.filter(({ label }) =>
        ["Kementerian Pembina", "Naungan", "NPYP", "No. SK. Pendirian", "Tanggal SK. Pendirian", "Nomor SK Operasional", "Tanggal SK Operasional", "File SK Operasional", "Tanggal Upload SK Op.", "Akreditasi"].includes(label),
      ),
    },
    {
      title: "Sarana Prasarana",
      fields: schoolFields.filter(({ label }) =>
        ["Luas Tanah", "Akses Internet", "Sumber Listrik"].includes(label),
      ),
    },
  ];

  return (
    <section className="vision-page relative left-1/2 -my-16 min-h-screen w-screen -translate-x-1/2 overflow-hidden bg-gradient-to-br from-[#f7faff] via-white to-[#edf3ff] px-5 pt-18 pb-10 text-slate-700 sm:px-8 sm:pt-20 sm:pb-12 lg:px-12 md:-my-24">
      <div aria-hidden="true" className="vision-decoration">
        <span className="vision-orb vision-orb-top" />
        <span className="vision-orb vision-orb-bottom" />
        <span className="vision-dots vision-dots-top" />
        <span className="vision-dots vision-dots-bottom" />
      </div>
      <main className="relative z-10 mx-auto max-w-7xl">
      <header className="mb-3 text-center sm:mb-4">
        <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#2149b5] sm:text-xs">
          Tentang Kami
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-[#171b25] sm:text-5xl lg:text-6xl" style={{ fontFamily: "var(--font-montserrat), sans-serif" }}>
          Data &amp; Identitas <span className="text-[#2149b5]">Sekolah</span>
        </h1>
      </header>

      <p className="mx-auto mb-16 max-w-2xl text-center text-sm leading-relaxed text-slate-600 sm:mb-20 sm:text-base">
        Informasi resmi mengenai identitas, perizinan, akreditasi, dan sarana
        prasarana sekolah.
      </p>

      {data ? (
        <div className="school-data-groups mx-auto max-w-6xl">
          {schoolFieldGroups.map((group) => (
            <section className="school-data-group" key={group.title}>
              <h2 className="school-data-heading">{group.title}</h2>
              <dl className="school-data-fields">
                {group.fields.map((field) => (
                  <div
                    key={field.label}
                    className={`school-data-item ${["Alamat", "File SK Operasional"].includes(field.label) ? "school-data-item-wide" : ""}`}
                  >
                    <dt>{field.label}</dt>
                    <dd>{field.value || "-"}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
          </div>
      ) : (
        <div className="py-16 text-center text-slate-600 italic">
          Data identitas sekolah belum dimasukkan di database.
        </div>
      )}
      </main>
    </section>
  );
}
