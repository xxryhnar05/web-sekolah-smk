'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabaseBrowser as supabase } from '@/lib/supabaseBrowserClient'
import {
  Plus,
  Trash2,
  Edit3,
  Loader2,
  CheckCircle2,
  AlertCircle,
  X,
  Bell,
  User,
  Calendar,
  Eye,
  EyeOff,
  Save,
  Search,
} from 'lucide-react'

interface PengumumanItem {
  id: string
  title: string
  author_name: string
  upload_date: string
  content: string
  is_active: boolean
}

export default function AdminPengumumanPage() {
  const router = useRouter()
  const [items, setItems] = useState<PengumumanItem[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)
  const [searchQuery, setSearchQuery] = useState('')

  // State Modal CRUD
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)

  // State Form Input
  const [title, setTitle] = useState('')
  const [authorName, setAuthorName] = useState('Admin Redaksi')
  const [uploadDate, setUploadDate] = useState(new Date().toISOString().split('T')[0])
  const [content, setContent] = useState('')
  const [isActive, setIsActive] = useState<boolean>(true)

  const fetchPengumuman = async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('pengumuman')
        .select('*')
        .order('upload_date', { ascending: false })

      if (error) throw error
      setItems(data || [])
    } catch (err: any) {
      setStatusMessage({ type: 'error', text: err.message || 'Gagal memuat data pengumuman.' })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchPengumuman()
  }, [])

  const handleOpenAddModal = () => {
    setEditingId(null)
    setTitle('')
    setAuthorName('Admin Redaksi')
    setUploadDate(new Date().toISOString().split('T')[0])
    setContent('')
    setIsActive(true)
    setIsModalOpen(true)
  }

  const handleOpenEditModal = (item: PengumumanItem) => {
    setEditingId(item.id)
    setTitle(item.title)
    setAuthorName(item.author_name)
    setUploadDate(item.upload_date)
    setContent(item.content)
    setIsActive(item.is_active)
    setIsModalOpen(true)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setStatusMessage(null)

    try {
      const payload = {
        title: title.trim(),
        author_name: authorName.trim(),
        upload_date: uploadDate,
        content: content.trim(),
        is_active: isActive,
        updated_at: new Date().toISOString(),
      }

      if (editingId) {
        const { error } = await supabase
          .from('pengumuman')
          .update(payload)
          .eq('id', editingId)

        if (error) throw error
        setStatusMessage({ type: 'success', text: 'Pengumuman berhasil diperbarui!' })
      } else {
        const { error } = await supabase
          .from('pengumuman')
          .insert([payload])

        if (error) throw error
        setStatusMessage({ type: 'success', text: 'Pengumuman baru berhasil ditambahkan!' })
      }

      setIsModalOpen(false)
      fetchPengumuman()
      router.refresh()
    } catch (err: any) {
      setStatusMessage({ type: 'error', text: err.message || 'Gagal menyimpan pengumuman.' })
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id: string, itemTitle: string) => {
    if (!confirm(`Apakah Anda yakin ingin menghapus pengumuman "${itemTitle}"?`)) return

    try {
      const { error } = await supabase
        .from('pengumuman')
        .delete()
        .eq('id', id)

      if (error) throw error
      setStatusMessage({ type: 'success', text: `Pengumuman "${itemTitle}" berhasil dihapus.` })
      fetchPengumuman()
      router.refresh()
    } catch (err: any) {
      setStatusMessage({ type: 'error', text: err.message || 'Gagal menghapus pengumuman.' })
    }
  }

  const handleToggleActive = async (id: string, currentStatus: boolean) => {
    try {
      const { error } = await supabase
        .from('pengumuman')
        .update({ is_active: !currentStatus, updated_at: new Date().toISOString() })
        .eq('id', id)

      if (error) throw error
      fetchPengumuman()
    } catch (err: any) {
      setStatusMessage({ type: 'error', text: 'Gagal mengubah status aktif pengumuman.' })
    }
  }

  const filteredItems = items.filter((item) =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.author_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.content.toLowerCase().includes(searchQuery.toLowerCase())
  )

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center text-slate-400">
        <Loader2 className="h-6 w-6 animate-spin text-blue-400" />
        <span className="ml-3 text-sm">Memuat data Admin Pengumuman...</span>
      </div>
    )
  }

  return (
    <div className="mx-auto w-full max-w-[1440px] space-y-7 font-sans text-[#34435b] antialiased">
      <header className="relative isolate flex flex-col gap-4 overflow-hidden rounded-2xl bg-[#1c2e70] px-6 py-7 text-white shadow-[0_16px_36px_rgba(28,46,112,0.16)] sm:flex-row sm:items-center sm:justify-between sm:px-9 sm:py-8">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[url('/batik2.png')] bg-[length:420px_auto] bg-right-top bg-no-repeat opacity-35 mix-blend-screen" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-[#1c2e70] via-[#1c2e70]/95 to-[#1c2e70]/35" />
        <div className="relative max-w-2xl">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-blue-300">
            Manajemen Konten
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl flex items-center gap-2">
            <Bell className="h-7 w-7 text-blue-400" />
            Kelola Pengumuman Sekolah
          </h1>
          <p className="mt-1.5 text-xs text-white/65 sm:text-sm">
            Tambah, edit, dan kelola informasi pengumuman penting sekolah.
          </p>
        </div>

        <button
          onClick={handleOpenAddModal}
          className="inline-flex items-center gap-2 rounded-xl border border-blue-400/40 bg-gradient-to-r from-blue-500/20 via-blue-400/20 to-blue-500/20 px-4 py-2.5 text-xs font-bold text-blue-300 shadow-lg transition hover:border-blue-400 hover:bg-blue-400 hover:text-slate-950 shrink-0"
        >
          <Plus className="h-4 w-4" />
          <span>Tambah Pengumuman Baru</span>
        </button>
      </header>

      {statusMessage && (
        <div
          className={`flex items-center gap-3 rounded-xl border p-4 text-xs font-medium ${
            statusMessage.type === 'success'
              ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
              : 'border-red-200 bg-red-50 text-red-700'
          }`}
        >
          {statusMessage.type === 'success' ? (
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
          ) : (
            <AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
          )}
          <span>{statusMessage.text}</span>
        </div>
      )}

      {/* Bar Pencarian */}
      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Cari judul pengumuman, pengunggah, atau isi pengumuman..."
          className="w-full rounded-xl border border-[#dce5f3] bg-white pl-10 pr-4 py-3 text-sm text-[#1c2e70] placeholder:text-slate-400 focus:border-[#3157bd] focus:outline-none focus:ring-4 focus:ring-[#3157bd]/10"
        />
      </div>

      {/* Grid Daftar Pengumuman */}
      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className={`group flex flex-col justify-between rounded-2xl border bg-white p-5 shadow-[0_8px_24px_rgba(31,55,120,0.045)] transition ${
                item.is_active
                  ? 'border-[#dce5f3] hover:border-[#3157bd]'
                  : 'border-[#dce5f3] opacity-60'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-[#dfcfaa] bg-[#f4f7ff] px-2.5 py-1 text-[10px] font-bold text-[#2149b5]">
                    <Bell className="h-3 w-3" /> PENGUMUMAN
                  </span>
                  {!item.is_active && (
                    <span className="rounded-md border border-red-500/30 bg-red-500/20 px-2 py-0.5 text-[10px] text-red-300 font-semibold">
                      Sembunyi
                    </span>
                  )}
                </div>

                <h3 className="text-sm font-bold text-[#1c2e70] line-clamp-2 group-hover:text-[#2149b5] transition-colors">
                  {item.title}
                </h3>

                <p className="text-xs text-slate-500 line-clamp-3 leading-relaxed">
                  {item.content}
                </p>

                <div className="pt-2 space-y-1 text-xs text-slate-500 border-t border-[#dce5f3]">
                  <p className="flex items-center gap-1.5">
                    <User className="h-3.5 w-3.5 text-[#2149b5]" />
                    <span>Pengunggah: <strong className="text-[#34435b]">{item.author_name}</strong></span>
                  </p>
                  <p className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-[#2149b5]" />
                    <span>Tanggal: <strong className="text-[#34435b]">{new Date(item.upload_date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</strong></span>
                  </p>
                </div>
              </div>

              {/* Tombol Aksi */}
              <div className="flex items-center justify-between pt-4 mt-4 border-t border-[#dce5f3]">
                <button
                  onClick={() => handleToggleActive(item.id, item.is_active)}
                  title={item.is_active ? 'Sembunyikan' : 'Tampilkan'}
                  className={`rounded-lg border p-1.5 transition ${
                    item.is_active
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-600 hover:text-white'
                      : 'border-[#dce5f3] bg-[#f8faff] text-slate-500 hover:bg-slate-600 hover:text-white'
                  }`}
                >
                  {item.is_active ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                </button>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleOpenEditModal(item)}
                    className="flex items-center gap-1 rounded-lg border border-[#dce5f3] bg-[#f8faff] px-3 py-1.5 text-xs font-medium text-[#34435b] transition hover:border-[#3157bd] hover:bg-[#edf2ff]"
                  >
                    <Edit3 className="h-3.5 w-3.5 text-blue-400" /> Edit
                  </button>
                  <button
                    onClick={() => handleDelete(item.id, item.title)}
                    className="flex items-center gap-1 rounded-lg border border-red-500/20 bg-red-500/10 px-3 py-1.5 text-xs font-medium text-red-300 transition hover:bg-red-500 hover:text-white"
                  >
                    <Trash2 className="h-3.5 w-3.5" /> Hapus
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-[#dce5f3] bg-[#f8faff] py-12 text-center text-sm text-slate-500">
          Belum ada pengumuman. Klik tombol &quot;Tambah Pengumuman Baru&quot; di atas.
        </div>
      )}

      {/* MODAL FORM CREATE / EDIT PENGUMUMAN */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-[#dfcfaa] bg-white p-6 text-[#34435b] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#dce5f3] pb-4">
              <h2 className="text-base font-bold text-[#1c2e70] flex items-center gap-2">
                <Bell className="h-5 w-5 text-[#2149b5]" />
                {editingId ? 'Edit Pengumuman' : 'Tambah Pengumuman Baru'}
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="rounded-lg bg-[#edf2ff] p-1.5 text-slate-500 transition hover:bg-[#e8e2d4] hover:text-[#1c2e70]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-4 space-y-4 [&_label]:text-[#34435b] [&_input:not([type=file])]:border-[#dce5f3] [&_input:not([type=file])]:bg-[#f8faff] [&_input:not([type=file])]:text-[#1c2e70] [&_input:not([type=file])]:placeholder:text-slate-400 [&_input:not([type=file])]:focus:border-[#3157bd] [&_textarea]:border-[#dce5f3] [&_textarea]:bg-[#f8faff] [&_textarea]:text-[#1c2e70] [&_textarea]:placeholder:text-slate-400 [&_textarea]:focus:border-[#3157bd]">
              {/* Judul Pengumuman */}
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-300">
                  Judul Pengumuman
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Contoh: Pengumuman Libur Hari Raya & Jadwal Kegiatan Pembelajaran"
                  className="w-full rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2.5 text-sm text-white focus:border-blue-400/60 focus:outline-none"
                />
              </div>

              {/* Pengunggah & Tanggal Upload */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-300">
                    Nama Akun Pengunggah
                  </label>
                  <input
                    type="text"
                    required
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    placeholder="Contoh: Admin Redaksi / Kepala Sekolah"
                    className="w-full rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2.5 text-xs text-white focus:border-blue-400/60 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-300">
                    Tanggal Upload
                  </label>
                  <input
                    type="date"
                    required
                    value={uploadDate}
                    onChange={(e) => setUploadDate(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2.5 text-xs text-white focus:border-blue-400/60 focus:outline-none"
                  />
                </div>
              </div>

              {/* Teks Isi Pengumuman */}
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-300">
                  Teks Isi Pengumuman
                </label>
                <textarea
                  rows={8}
                  required
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Tuliskan lengkap narasi atau poin-poin pengumuman di sini..."
                  className="w-full rounded-xl border border-white/10 bg-slate-950 p-3.5 text-sm text-white placeholder-slate-600 focus:border-blue-400/60 focus:outline-none font-sans leading-relaxed"
                />
              </div>

              {/* Toggle Status */}
              <div className="flex items-center justify-between rounded-xl border border-[#dce5f3] bg-[#f8faff] p-3">
                <span className="text-xs font-semibold text-[#34435b]">Tampilkan di Halaman User?</span>
                <button
                  type="button"
                  onClick={() => setIsActive(!isActive)}
                  className={`rounded-lg border px-3 py-1 text-xs font-bold transition ${
                    isActive
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                      : 'border-[#dce5f3] bg-white text-slate-500'
                  }`}
                >
                  {isActive ? 'Aktif (Tampil)' : 'Sembunyi'}
                </button>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end gap-2 border-t border-[#dce5f3] pt-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-xl border border-[#dce5f3] px-4 py-2 text-xs font-semibold text-slate-600 transition hover:border-[#3157bd] hover:text-[#1c2e70]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-b from-[#5577d5] to-[#3157bd] px-5 py-2.5 text-xs font-semibold text-[#1c2e70] shadow-[0_4px_12px_rgba(49,87,189,0.25)] transition hover:from-[#6c88dc] hover:to-[#5577d5] disabled:cursor-wait disabled:opacity-50"
                >
                  {saving ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Menyimpan...</span>
                    </>
                  ) : (
                    <>
                      <Save className="h-4 w-4" />
                      <span>Simpan Pengumuman</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}