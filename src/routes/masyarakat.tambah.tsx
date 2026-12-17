import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import { ImagePlus, X } from "lucide-react";
import { useState, type ChangeEvent, type FormEvent } from "react";
import { toast } from "sonner";

import { PageHeader } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useApp } from "@/hooks/use-app";
import { compressPhoto } from "@/lib/photo";
import { DAMAGE_TYPES } from "@/lib/reports";

export const Route = createFileRoute("/masyarakat/tambah")({
  head: () => ({
    meta: [
      { title: "Buat Laporan – SafeRoad" },
      { name: "description", content: "Kirim laporan kerusakan jalan atau fasilitas umum di sekitar Anda." },
      { property: "og:title", content: "Buat Laporan – SafeRoad" },
      { property: "og:description", content: "Kirim laporan kerusakan jalan atau fasilitas umum di sekitar Anda." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: NewReport,
});

function todayIso(): string {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function NewReport() {
  const { user, addReport } = useApp();
  const navigate = useNavigate();
  const [type, setType] = useState("");
  const [location, setLocation] = useState("");
  const [date, setDate] = useState(todayIso);
  const [description, setDescription] = useState("");
  const [photo, setPhoto] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handlePhoto = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setErrors((prev) => ({ ...prev, photo: "Berkas harus berupa gambar (JPG atau PNG)." }));
      return;
    }
    try {
      setPhoto(await compressPhoto(file));
      setErrors((prev) => {
        const { photo: _removed, ...rest } = prev;
        return rest;
      });
    } catch {
      setErrors((prev) => ({ ...prev, photo: "Foto tidak bisa dibaca. Coba foto lain." }));
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!type) next["type"] = "Pilih jenis kerusakan.";
    if (location.trim().length < 5) next["location"] = "Tuliskan lokasi dengan jelas (minimal 5 huruf).";
    if (!date) next["date"] = "Pilih tanggal kejadian.";
    else if (date > todayIso()) next["date"] = "Tanggal tidak boleh melebihi hari ini.";
    if (description.trim().length < 10) next["description"] = "Jelaskan kerusakan minimal 10 huruf.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const report = addReport({ type, location, date, description, ...(photo ? { photo } : {}) });
    if (report) {
      toast.success(`Laporan ${report.id} berhasil dikirim`);
      void navigate({ to: "/masyarakat/laporan" });
    } else {
      toast.error("Laporan gagal disimpan. Coba kirim tanpa foto atau dengan foto yang lebih kecil.");
    }
  };

  return (
    <>
      <PageHeader title="Buat Laporan" description="Isi keterangan kerusakan selengkap mungkin agar mudah ditindaklanjuti." />

      <form
        onSubmit={handleSubmit}
        noValidate
        className="max-w-2xl space-y-5 rounded-2xl border border-border bg-card p-5 shadow-soft sm:p-7"
      >
        <div className="space-y-2">
          <Label htmlFor="pelapor">Nama pelapor</Label>
          <Input id="pelapor" value={user?.name ?? ""} readOnly className="bg-muted" />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="jenis">Jenis kerusakan</Label>
            <Select value={type} onValueChange={setType}>
              <SelectTrigger id="jenis" className="w-full">
                <SelectValue placeholder="Pilih jenis kerusakan" />
              </SelectTrigger>
              <SelectContent>
                {DAMAGE_TYPES.map((t) => (
                  <SelectItem key={t} value={t}>
                    {t}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <FieldError message={errors["type"]} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="tanggal">Tanggal kejadian</Label>
            <Input id="tanggal" type="date" max={todayIso()} value={date} onChange={(e) => setDate(e.target.value)} />
            <FieldError message={errors["date"]} />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="lokasi">Lokasi kerusakan</Label>
          <Input
            id="lokasi"
            placeholder="Contoh: Jl. Merdeka No. 10, depan kantor kelurahan"
            maxLength={150}
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
          <FieldError message={errors["location"]} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="deskripsi">Deskripsi kerusakan</Label>
          <Textarea
            id="deskripsi"
            rows={5}
            maxLength={600}
            placeholder="Jelaskan kondisi kerusakan, ukuran, dan dampaknya bagi warga."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <FieldError message={errors["description"]} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="foto">Foto kerusakan (opsional)</Label>
          {photo ? (
            <div className="relative overflow-hidden rounded-xl border border-border">
              <img src={photo} alt="Pratinjau foto kerusakan" className="max-h-64 w-full object-cover" />
              <Button
                type="button"
                size="sm"
                variant="secondary"
                className="absolute right-2 top-2"
                onClick={() => setPhoto(null)}
              >
                <X className="size-4" /> Hapus foto
              </Button>
            </div>
          ) : (
            <label
              htmlFor="foto"
              className="flex cursor-pointer flex-col items-center gap-2 rounded-xl border border-dashed border-border bg-muted px-4 py-6 text-center text-sm text-muted-foreground transition-colors hover:bg-secondary"
            >
              <ImagePlus className="size-6 text-primary" />
              <span>
                <span className="font-semibold text-primary">Pilih foto</span> kerusakan dari perangkat Anda
              </span>
            </label>
          )}
          <input id="foto" type="file" accept="image/*" className="sr-only" onChange={handlePhoto} />
          <FieldError message={errors["photo"]} />
        </div>

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Button asChild variant="outline">
            <Link to="/masyarakat">Batal</Link>
          </Button>
          <Button type="submit">Kirim laporan</Button>
        </div>
      </form>
    </>
  );
}

function FieldError({ message }: { message: string | undefined }) {
  if (!message) return null;
  return (
    <p role="alert" className="text-sm font-medium text-destructive">
      {message}
    </p>
  );
}
