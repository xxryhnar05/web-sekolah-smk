-- Isi profil konsentrasi keahlian TBSM dan DPB pada public.majors.
-- Jalankan di Supabase SQL Editor; skrip bisa dijalankan ulang.
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM public.majors WHERE lower(code) = 'tbsm' OR lower(slug) = 'tbsm') THEN
    UPDATE public.majors
    SET name = 'Teknik dan Bisnis Sepeda Motor (TBSM)',
        graduate_competency = 'Peserta didik mempelajari perawatan dan perbaikan sepeda motor, sistem mesin, kelistrikan, pemindah tenaga, serta teknologi sepeda motor terkini. Pembelajaran praktik membangun ketelitian, keselamatan kerja, pelayanan pelanggan, dan kemampuan mendiagnosis gangguan.',
        description = 'Peserta didik mempelajari perawatan dan perbaikan sepeda motor, sistem mesin, kelistrikan, pemindah tenaga, serta teknologi sepeda motor terkini.',
        job_intro = 'Lulusan dapat berkarier di bidang servis dan perawatan sepeda motor, industri otomotif, maupun mengembangkan usaha mandiri.',
        job_opportunities_text = 'Lulusan dapat berkarier di bidang servis dan perawatan sepeda motor, industri otomotif, maupun mengembangkan usaha mandiri.',
        job_opportunities = ARRAY['Mekanik sepeda motor', 'Teknisi servis dan perawatan', 'Service advisor', 'Teknisi pemeriksaan kendaraan', 'Wirausaha bengkel sepeda motor'],
        lab_facilities_list = ARRAY['Peralatan servis dan perawatan sepeda motor', 'Peralatan ukur dan pemeriksaan mesin', 'Peralatan sistem kelistrikan sepeda motor', 'Perlengkapan keselamatan kerja dan praktik'],
        advantages_text = 'Pembelajaran menggabungkan pemahaman teknologi otomotif dengan latihan praktik yang terarah agar peserta didik siap menghadapi kebutuhan dunia kerja.',
        advantages = ARRAY['Praktik perawatan dan perbaikan kendaraan', 'Pengenalan sistem mesin dan kelistrikan', 'Pembiasaan prosedur keselamatan kerja', 'Bekal pelayanan pelanggan dan kewirausahaan']
    WHERE lower(code) = 'tbsm' OR lower(slug) = 'tbsm';
  ELSE
    INSERT INTO public.majors (code, name, slug, description, graduate_competency, job_intro, job_opportunities_text, job_opportunities, lab_facilities_list, advantages_text, advantages)
    VALUES (
      'TBSM', 'Teknik dan Bisnis Sepeda Motor (TBSM)', 'tbsm',
      'Peserta didik mempelajari perawatan dan perbaikan sepeda motor, sistem mesin, kelistrikan, pemindah tenaga, serta teknologi sepeda motor terkini.',
      'Peserta didik mempelajari perawatan dan perbaikan sepeda motor, sistem mesin, kelistrikan, pemindah tenaga, serta teknologi sepeda motor terkini. Pembelajaran praktik membangun ketelitian, keselamatan kerja, pelayanan pelanggan, dan kemampuan mendiagnosis gangguan.',
      'Lulusan dapat berkarier di bidang servis dan perawatan sepeda motor, industri otomotif, maupun mengembangkan usaha mandiri.',
      'Lulusan dapat berkarier di bidang servis dan perawatan sepeda motor, industri otomotif, maupun mengembangkan usaha mandiri.',
      ARRAY['Mekanik sepeda motor', 'Teknisi servis dan perawatan', 'Service advisor', 'Teknisi pemeriksaan kendaraan', 'Wirausaha bengkel sepeda motor'],
      ARRAY['Peralatan servis dan perawatan sepeda motor', 'Peralatan ukur dan pemeriksaan mesin', 'Peralatan sistem kelistrikan sepeda motor', 'Perlengkapan keselamatan kerja dan praktik'],
      'Pembelajaran menggabungkan pemahaman teknologi otomotif dengan latihan praktik yang terarah agar peserta didik siap menghadapi kebutuhan dunia kerja.',
      ARRAY['Praktik perawatan dan perbaikan kendaraan', 'Pengenalan sistem mesin dan kelistrikan', 'Pembiasaan prosedur keselamatan kerja', 'Bekal pelayanan pelanggan dan kewirausahaan']
    );
  END IF;

  IF EXISTS (SELECT 1 FROM public.majors WHERE lower(code) = 'dpb' OR lower(slug) = 'dpb') THEN
    UPDATE public.majors
    SET graduate_competency = 'Peserta didik mengembangkan kompetensi sesuai bidang DPB melalui pemahaman dasar keahlian, penggunaan peralatan kerja, penerapan prosedur keselamatan, serta proses perencanaan dan penyelesaian pekerjaan secara teliti dan bertanggung jawab.',
        description = 'Peserta didik mengembangkan kompetensi sesuai bidang DPB melalui pemahaman dasar keahlian, penggunaan peralatan kerja, penerapan prosedur keselamatan, serta proses perencanaan dan penyelesaian pekerjaan.',
        job_intro = 'Kompetensi DPB menjadi bekal untuk memasuki dunia kerja sesuai bidang keahlian, melanjutkan pendidikan, atau merintis usaha secara mandiri.',
        job_opportunities_text = 'Kompetensi DPB menjadi bekal untuk memasuki dunia kerja sesuai bidang keahlian, melanjutkan pendidikan, atau merintis usaha secara mandiri.',
        job_opportunities = ARRAY['Staf atau asisten teknis sesuai bidang keahlian', 'Operator proses kerja atau produksi', 'Asisten pelaksana pekerjaan', 'Staf layanan bidang terkait', 'Wirausaha sesuai kompetensi'],
        lab_facilities_list = ARRAY['Peralatan praktik dasar sesuai bidang keahlian', 'Perangkat kerja dan alat ukur pendukung', 'Komputer dan perangkat lunak pembelajaran', 'Perlengkapan keselamatan dan kesehatan kerja'],
        advantages_text = 'Pembelajaran mengutamakan keterampilan praktik, ketelitian, disiplin, dan kemampuan menyelesaikan pekerjaan sesuai prosedur.',
        advantages = ARRAY['Kegiatan belajar berbasis praktik', 'Pembiasaan disiplin dan keselamatan kerja', 'Penguatan pemecahan masalah dan ketelitian', 'Bekal untuk bekerja maupun berwirausaha']
    WHERE lower(code) = 'dpb' OR lower(slug) = 'dpb';
  ELSE
    INSERT INTO public.majors (code, name, slug, description, graduate_competency, job_intro, job_opportunities_text, job_opportunities, lab_facilities_list, advantages_text, advantages)
    VALUES (
      'DPB', 'DPB', 'dpb',
      'Peserta didik mengembangkan kompetensi sesuai bidang DPB melalui pemahaman dasar keahlian, penggunaan peralatan kerja, penerapan prosedur keselamatan, serta proses perencanaan dan penyelesaian pekerjaan.',
      'Peserta didik mengembangkan kompetensi sesuai bidang DPB melalui pemahaman dasar keahlian, penggunaan peralatan kerja, penerapan prosedur keselamatan, serta proses perencanaan dan penyelesaian pekerjaan secara teliti dan bertanggung jawab.',
      'Kompetensi DPB menjadi bekal untuk memasuki dunia kerja sesuai bidang keahlian, melanjutkan pendidikan, atau merintis usaha secara mandiri.',
      'Kompetensi DPB menjadi bekal untuk memasuki dunia kerja sesuai bidang keahlian, melanjutkan pendidikan, atau merintis usaha secara mandiri.',
      ARRAY['Staf atau asisten teknis sesuai bidang keahlian', 'Operator proses kerja atau produksi', 'Asisten pelaksana pekerjaan', 'Staf layanan bidang terkait', 'Wirausaha sesuai kompetensi'],
      ARRAY['Peralatan praktik dasar sesuai bidang keahlian', 'Perangkat kerja dan alat ukur pendukung', 'Komputer dan perangkat lunak pembelajaran', 'Perlengkapan keselamatan dan kesehatan kerja'],
      'Pembelajaran mengutamakan keterampilan praktik, ketelitian, disiplin, dan kemampuan menyelesaikan pekerjaan sesuai prosedur.',
      ARRAY['Kegiatan belajar berbasis praktik', 'Pembiasaan disiplin dan keselamatan kerja', 'Penguatan pemecahan masalah dan ketelitian', 'Bekal untuk bekerja maupun berwirausaha']
    );
  END IF;
END $$;
