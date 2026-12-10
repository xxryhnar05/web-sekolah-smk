"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { supabaseBrowser } from "@/lib/supabaseBrowserClient";
import { ArrowRight, Eye, EyeOff, LockKeyhole, Mail, ShieldAlert } from "lucide-react";

export default function AdminLoginForm({ initialError }: { initialError?: string }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(initialError ?? null);

  const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setErrorMessage(null);

    try {
      const { data, error } = await supabaseBrowser.auth.signInWithPassword({ email, password });

      if (error) {
        setErrorMessage("Email atau password salah, atau login sementara tidak dapat diproses.");
        setLoading(false);
        return;
      }

      if (data.session) {
        router.replace("/admin/dashboard");
      } else {
        setErrorMessage("Login belum berhasil. Silakan coba kembali.");
        setLoading(false);
      }
    } catch (error) {
      console.error("Gagal memproses login admin:", error);
      setErrorMessage("Terjadi kesalahan sistem. Silakan coba lagi.");
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#080b14] p-2 sm:p-3">
      <div className="mx-auto grid min-h-[calc(100svh-1rem)] max-w-[1800px] overflow-hidden rounded-2xl bg-white shadow-2xl sm:min-h-[calc(100svh-1.5rem)] lg:grid-cols-[1.08fr_0.92fr]">
        <section className="relative isolate min-h-[410px] overflow-hidden bg-[#f7f9ff] sm:min-h-[520px] lg:min-h-[calc(100svh-1.5rem)]">
          <Image
            src="/login.png"
            alt="Suasana kegiatan belajar di sekolah"
            fill
            priority
            sizes="(max-width: 1023px) 100vw, 56vw"
            className="-z-20 object-cover object-center opacity-[0.16]"
          />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-br from-white/95 via-white/80 to-[#e9efff]/85" />
          <div aria-hidden="true" className="absolute -left-24 top-28 h-[640px] w-[640px] rounded-full border border-white/80 bg-gradient-to-br from-white/45 via-[#f1f5ff]/20 to-[#ccd9ff]/25 shadow-[0_18px_34px_rgba(0,0,0,0.08)] sm:top-32 sm:h-[700px] sm:w-[700px]" />
          <div aria-hidden="true" className="absolute -left-20 top-36 h-[560px] w-[560px] rounded-full border border-[#e5ebfb] bg-gradient-to-tr from-white/15 via-white/5 to-[#dce6ff]/15 shadow-[0_14px_28px_rgba(0,0,0,0.06)] sm:top-40 sm:h-[620px] sm:w-[620px]" />
          <div aria-hidden="true" className="absolute -bottom-[560px] -left-24 h-[850px] w-[850px] rounded-full border border-white/20 bg-gradient-to-br from-[#527de0] via-[#244bb2] to-[#13276d] shadow-[0_-16px_32px_rgba(0,0,0,0.18)] sm:-bottom-[600px] sm:h-[950px] sm:w-[950px]" />
          <div aria-hidden="true" className="absolute right-[-8rem] top-[-8rem] -z-10 h-[26rem] w-[26rem] rounded-full bg-gradient-to-br from-white via-[#e7edff]/80 to-[#cbd8ff]/50 shadow-[0_20px_42px_rgba(0,0,0,0.08)] blur-2xl" />

          <div className="absolute left-5 top-5 flex items-center gap-3 sm:left-8 sm:top-8 lg:left-10 lg:top-9">
            <Image src="/logoo.png" width={58} height={58} alt="Logo SMK Muhammadiyah 1 Kota Mojokerto" className="h-12 w-12 object-contain sm:h-14 sm:w-14" />
            <p className="text-sm font-extrabold leading-tight tracking-[-0.02em] text-[#477f9b] sm:text-lg">SMK Muhammadiyah 1<br />Kota Mojokerto</p>
          </div>

          <div aria-hidden="true" className="absolute left-7 top-[36%] hidden h-10 w-10 rotate-45 bg-[#1d3588] sm:block"><span className="absolute inset-[8px] rotate-0 bg-white" /></div>
          <div aria-hidden="true" className="absolute right-[16%] top-[34%] hidden h-3 w-3 rotate-45 bg-[#9eb5f1] sm:block" />
          <div aria-hidden="true" className="absolute right-[8%] top-[46%] hidden h-2.5 w-2.5 rotate-45 bg-[#365ab5] sm:block" />

          <div className="absolute bottom-5 left-[6%] h-[72%] w-[58%] sm:bottom-8 sm:left-[6%] sm:h-[78%] sm:w-[58%]">
            <span aria-hidden="true" className="absolute bottom-[1%] left-1/2 h-[4%] w-[62%] -translate-x-1/2 rounded-full bg-black/40 blur-md sm:blur-lg" />
            <Image src="/maskot1.png" alt="Maskot siswi SMK" fill sizes="(max-width: 1023px) 50vw, 30vw" className="object-contain object-bottom" />
          </div>
          <div className="absolute bottom-5 right-[1%] h-[72%] w-[70%] sm:bottom-8 sm:right-[1%] sm:h-[78%] sm:w-[70%]">
            <span aria-hidden="true" className="absolute bottom-[1%] left-1/2 h-[4%] w-[64%] -translate-x-1/2 rounded-full bg-black/40 blur-md sm:blur-lg" />
            <Image src="/maskot2.png?rev=2" alt="Maskot siswa SMK" fill sizes="(max-width: 1023px) 65vw, 40vw" unoptimized className="origin-bottom object-contain object-bottom translate-y-[3%]" />
          </div>

          <p className="absolute bottom-3 left-5 z-10 text-[9px] text-white/80 sm:bottom-5 sm:left-8 sm:text-[10px] lg:left-10">© SMK Muhammadiyah 1 Kota Mojokerto</p>
        
        </section>

        <section className="relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-white via-white to-[#f3f6ff] px-5 py-10 sm:px-10 lg:px-12">
          <div aria-hidden="true" className="absolute -right-28 -top-28 h-80 w-80 rounded-full border-[32px] border-[#f0f3fc]" />
          <div aria-hidden="true" className="absolute -bottom-40 -left-32 h-80 w-80 rounded-full bg-[#f5f7fd]" />
          <div className="relative w-full max-w-[460px] rounded-2xl border border-slate-100 bg-white/90 p-6 shadow-[0_18px_55px_rgba(25,45,100,0.12)] sm:p-9 lg:p-10">
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-[#edf2ff] text-[#2149b5]"><LockKeyhole aria-hidden="true" className="h-5 w-5" /></div>
            <div className="mb-7">
              <h1 className="text-2xl font-bold tracking-tight text-[#1c2e70] sm:text-[28px]" style={{ fontFamily: "var(--font-montserrat), sans-serif" }}>Selamat Datang Kembali!</h1>
              <p className="mt-2 text-sm leading-6 text-slate-500">Masuk ke akun Anda untuk mengakses informasi dan layanan SMK Muhammadiyah 1 Kota Mojokerto.</p>
            </div>

            {errorMessage && <div aria-live="polite" className="mb-5 flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-3.5 py-3 text-sm text-red-700"><ShieldAlert aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" /><span>{errorMessage}</span></div>}

            <form onSubmit={handleLogin} className="space-y-4">
              <div className="relative">
                <label htmlFor="email" className="sr-only">Email administrator</label>
                <Mail aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-slate-400" />
                <input id="email" name="email" type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Email administrator" className="w-full rounded-lg border border-slate-200 bg-white py-3 pl-11 pr-3.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#3157bd] focus:ring-4 focus:ring-[#3157bd]/10" />
              </div>
              <div className="relative">
                <label htmlFor="password" className="sr-only">Password</label>
                <LockKeyhole aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-slate-400" />
                <input id="password" name="password" type={showPassword ? "text" : "password"} autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Password" className="w-full rounded-lg border border-slate-200 bg-white py-3 pl-11 pr-11 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#3157bd] focus:ring-4 focus:ring-[#3157bd]/10" />
                <button type="button" onClick={() => setShowPassword((visible) => !visible)} aria-label={showPassword ? "Sembunyikan password" : "Tampilkan password"} className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 transition hover:text-[#2149b5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3157bd]">{showPassword ? <EyeOff aria-hidden="true" className="h-[18px] w-[18px]" /> : <Eye aria-hidden="true" className="h-[18px] w-[18px]" />}</button>
              </div>
              <button type="submit" disabled={loading} className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#1c307d] to-[#2446aa] px-4 py-3.5 text-sm font-semibold text-white shadow-[0_6px_16px_rgba(31,61,151,0.2)] transition hover:from-[#172967] hover:to-[#1e3d9a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3157bd] disabled:cursor-wait disabled:opacity-70">
                <span>{loading ? "Memproses..." : "Masuk"}</span><ArrowRight aria-hidden="true" className="h-4 w-4" />
              </button>
            </form>

            <p className="mt-7 text-center text-xs leading-5 text-slate-500">Belum punya akun? <span className="font-medium text-[#3157bd]">Hubungi administrator sekolah.</span></p>
          </div>
        </section>
      </div>
    </main>
  );
}
