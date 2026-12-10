import { BookOpen, GraduationCap, IdCard, MapPin, User } from "lucide-react";

export interface StaffDirectoryItem {
  id: string;
  name: string;
  position: string;
  photo_url: string | null;
  details: { label: string; value: string }[];
}

export default function StaffDirectory({
  staff,
  emptyMessage,
  layout = "default",
}: {
  staff: StaffDirectoryItem[];
  emptyMessage: string;
  layout?: "default" | "profile-cards";
}) {
  if (staff.length === 0) {
    return <p className="py-16 text-center text-sm italic text-slate-500">{emptyMessage}</p>;
  }

  if (layout === "profile-cards") {
    const iconForLabel = (label: string) => {
      if (label === "NIP") return IdCard;
      if (label === "Pendidikan") return GraduationCap;
      if (label === "Alamat") return MapPin;
      return BookOpen;
    };

    return (
      <div className="leader-profile-grid mx-auto grid w-full max-w-7xl grid-cols-1 gap-6">
        {staff.map((person) => (
          <article key={person.id} className="leader-card group grid w-full grid-cols-1 transition-transform duration-300 hover:-translate-y-1 sm:grid-cols-[minmax(150px,0.72fr)_minmax(0,1fr)]">
            <div className="leader-photo relative aspect-[3/4] w-full overflow-hidden sm:aspect-auto">
              {person.photo_url ? (
                <img
                  src={person.photo_url}
                  alt={person.name}
                  loading="lazy"
                  className="leader-photo-image h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.015]"
                />
              ) : (
                <div className="flex h-full min-h-64 w-full flex-col items-center justify-center p-6 text-slate-500">
                  <User className="h-16 w-16 stroke-1 text-slate-400" />
                  <span className="mt-2 text-xs font-medium">Foto Belum Tersedia</span>
                </div>
              )}
            </div>

            <div className="leader-details flex min-w-0 flex-col items-start px-5 py-6 text-left sm:px-6 sm:py-7">
              <div className="flex w-full flex-col items-start border-b border-[#e5ebf5] pb-4">
                <h2 className="line-clamp-2 text-lg font-bold leading-snug text-[#172b68] transition-colors group-hover:text-[#3157a6] sm:text-xl">
                  {person.name}
                </h2>
                <p className="mt-2 line-clamp-2 rounded-full bg-[#edf2ff] px-3 py-1 text-xs font-semibold text-[#2149b5] sm:text-sm">
                  {person.position}
                </p>
              </div>

              {person.details.length > 0 && (
                <dl className="mt-3 w-full space-y-2.5 text-xs sm:text-sm">
                  {person.details.map((detail) => {
                    const Icon = iconForLabel(detail.label);
                    return (
                      <div key={detail.label} className="leader-field-row flex min-w-0 items-center gap-3">
                        <span className="leader-field-icon" aria-hidden="true"><Icon size={18} strokeWidth={2.3} /></span>
                        <div className="min-w-0 flex-1">
                          <dt className="mb-[.1rem] text-left text-[0.68rem] font-medium text-slate-500 sm:text-xs">{detail.label}</dt>
                          <dd title={detail.value} className="line-clamp-2 break-words text-left font-medium leading-snug text-slate-700">{detail.value}</dd>
                        </div>
                      </div>
                    );
                  })}
                </dl>
              )}
            </div>
          </article>
        ))}
      </div>
    );
  }

  return (
    <div className="mx-auto grid w-full max-w-7xl grid-cols-1 justify-items-center gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-6 lg:gap-x-12">
      {staff.map((person, index) => {
        const remainder = staff.length % 3;
        const isLast = index === staff.length - 1;
        const isPenultimate = index === staff.length - 2;
        const centeredTabletLast = staff.length % 2 === 1 && isLast;
        const desktopPosition =
          remainder === 1 && isLast
            ? "lg:col-start-3"
            : remainder === 2 && isPenultimate
              ? "lg:col-start-2"
              : remainder === 2 && isLast
                ? "lg:col-start-4"
                : "";

        return (
        <article key={person.id} className={`group flex w-full max-w-md flex-col transition-transform duration-300 hover:-translate-y-1 sm:col-span-1 sm:col-start-auto lg:col-span-2 ${centeredTabletLast ? "sm:col-start-2" : ""} ${desktopPosition}`}>
          <div className="relative mx-auto aspect-4/5 w-full overflow-hidden">
            {person.photo_url ? (
              <img src={person.photo_url} alt={person.name} loading="lazy" className="h-full w-full object-cover object-center drop-shadow-[0_20px_30px_rgba(0,0,0,0.28)] transition-transform duration-500 group-hover:scale-[1.02]" />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center text-slate-500">
                <User className="h-16 w-16 stroke-1 text-slate-600" />
                <span className="mt-2 text-xs font-medium">Foto Belum Tersedia</span>
              </div>
            )}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-[#0a1429] to-transparent" />
          </div>
          <div className="mt-5 flex flex-1 flex-col items-center px-2 text-center">
            <h2 title={person.name} className="max-w-full break-words text-base font-bold leading-snug text-white transition-colors group-hover:text-amber-300 sm:text-lg">{person.name}</h2>
            <p title={person.position} className="mt-2 max-w-full break-words text-xs font-medium uppercase tracking-wider text-amber-400/80 sm:text-sm">{person.position}</p>
            {person.details.length > 0 && (
              <dl className="mt-5 w-full space-y-3 border-t border-slate-700/50 pt-4 text-center text-xs sm:text-sm">
                {person.details.map((detail) => (
                  <div key={detail.label} className="flex min-w-0 flex-col items-center gap-1">
                    <dt className="max-w-full break-words text-slate-500">{detail.label}</dt>
                    <dd title={detail.value} className="max-w-full break-words leading-relaxed text-slate-400 [overflow-wrap:anywhere]">{detail.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </article>
        );
      })}
    </div>
  );
}
