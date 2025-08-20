"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Loader2, UserPlus, AlertCircle, CheckCircle } from "lucide-react"
import { PatientService } from "@/lib/patient-service"
import type { PatientFormData } from "@/types/patient"

interface PatientFormProps {
  onSuccess: () => void
}

interface FormErrors {
  nama?: string
  nik?: string
  diagnosaMasuk?: string
  tanggalMasuk?: string
  dokterPenanggungJawab?: string
  ruangan?: string
}

const DOCTORS = [
  "Dr. Sarah Putri, Sp.PD",
  "Dr. Budi Santoso, Sp.PD",
  "Dr. Lisa Andriani, Sp.P",
  "Dr. Andi Pratama, Sp.PD",
  "Dr. Indira Sari, Sp.S",
  "Dr. Rizki Pratama, Sp.B",
  "Dr. Sari Wulandari, Sp.JP",
  "Dr. Agus Setiawan, Sp.P",
]

const ROOMS = [
  "VIP-101",
  "VIP-102",
  "VIP-103",
  "Kelas-1-201",
  "Kelas-1-202",
  "Kelas-1-203",
  "Kelas-1-204",
  "Kelas-1-205",
  "Kelas-2-301",
  "Kelas-2-302",
  "Kelas-2-303",
  "Kelas-2-310",
  "Kelas-2-315",
  "ICU-001",
  "ICU-002",
  "ICU-003",
  "ICCU-001",
  "ICCU-002",
]

export default function PatientForm({ onSuccess }: PatientFormProps) {
  const [formData, setFormData] = useState<PatientFormData>({
    nama: "",
    nik: "",
    diagnosaMasuk: "",
    tanggalMasuk: "",
    dokterPenanggungJawab: "",
    ruangan: "",
  })

  const [errors, setErrors] = useState<FormErrors>({})
  const [isLoading, setIsLoading] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    // Nama validation
    if (!formData.nama.trim()) {
      newErrors.nama = "Nama pasien wajib diisi"
    } else if (formData.nama.trim().length < 2) {
      newErrors.nama = "Nama minimal 2 karakter"
    }

    // NIK validation
    if (!formData.nik.trim()) {
      newErrors.nik = "NIK wajib diisi"
    } else if (!/^\d{16}$/.test(formData.nik)) {
      newErrors.nik = "NIK harus 16 digit angka"
    }

    // Diagnosa validation
    if (!formData.diagnosaMasuk.trim()) {
      newErrors.diagnosaMasuk = "Diagnosa masuk wajib diisi"
    } else if (formData.diagnosaMasuk.trim().length < 3) {
      newErrors.diagnosaMasuk = "Diagnosa minimal 3 karakter"
    }

    // Tanggal validation
    if (!formData.tanggalMasuk) {
      newErrors.tanggalMasuk = "Tanggal masuk wajib diisi"
    } else {
      const selectedDate = new Date(formData.tanggalMasuk)
      const today = new Date()
      today.setHours(0, 0, 0, 0)

      if (selectedDate > today) {
        newErrors.tanggalMasuk = "Tanggal masuk tidak boleh di masa depan"
      }
    }

    // Dokter validation
    if (!formData.dokterPenanggungJawab) {
      newErrors.dokterPenanggungJawab = "Dokter penanggung jawab wajib dipilih"
    }

    // Ruangan validation
    if (!formData.ruangan) {
      newErrors.ruangan = "Ruangan wajib dipilih"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleInputChange = (field: keyof PatientFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))

    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }

    // Reset submit status
    if (submitStatus !== "idle") {
      setSubmitStatus("idle")
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setIsLoading(true)
    setSubmitStatus("idle")

    try {
      await PatientService.addPatient(formData)
      setSubmitStatus("success")

      // Reset form
      setFormData({
        nama: "",
        nik: "",
        diagnosaMasuk: "",
        tanggalMasuk: "",
        dokterPenanggungJawab: "",
        ruangan: "",
      })

      // Redirect after success
      setTimeout(() => {
        onSuccess()
      }, 1500)
    } catch (error) {
      console.error("Error adding patient:", error)
      setSubmitStatus("error")
    } finally {
      setIsLoading(false)
    }
  }

  const getTodayDate = () => {
    const today = new Date()
    return today.toISOString().split("T")[0]
  }

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <UserPlus className="h-5 w-5" />
          Formulir Pasien Masuk
        </CardTitle>
      </CardHeader>
      <CardContent>
        {submitStatus === "success" && (
          <Alert className="mb-6 border-green-200 bg-green-50">
            <CheckCircle className="h-4 w-4 text-green-600" />
            <AlertDescription className="text-green-800">
              Pasien berhasil didaftarkan! Mengalihkan ke daftar pasien...
            </AlertDescription>
          </Alert>
        )}

        {submitStatus === "error" && (
          <Alert className="mb-6 border-red-200 bg-red-50">
            <AlertCircle className="h-4 w-4 text-red-600" />
            <AlertDescription className="text-red-800">
              Terjadi kesalahan saat mendaftarkan pasien. Silakan coba lagi.
            </AlertDescription>
          </Alert>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Nama */}
            <div className="space-y-2">
              <Label htmlFor="nama">Nama Pasien *</Label>
              <Input
                id="nama"
                type="text"
                value={formData.nama}
                onChange={(e) => handleInputChange("nama", e.target.value)}
                placeholder="Masukkan nama lengkap pasien"
                className={errors.nama ? "border-red-500" : ""}
              />
              {errors.nama && <p className="text-sm text-red-600">{errors.nama}</p>}
            </div>

            {/* NIK */}
            <div className="space-y-2">
              <Label htmlFor="nik">NIK *</Label>
              <Input
                id="nik"
                type="text"
                value={formData.nik}
                onChange={(e) => handleInputChange("nik", e.target.value.replace(/\D/g, "").slice(0, 16))}
                placeholder="16 digit NIK"
                className={errors.nik ? "border-red-500" : ""}
              />
              {errors.nik && <p className="text-sm text-red-600">{errors.nik}</p>}
            </div>

            {/* Tanggal Masuk */}
            <div className="space-y-2">
              <Label htmlFor="tanggalMasuk">Tanggal Masuk *</Label>
              <Input
                id="tanggalMasuk"
                type="date"
                value={formData.tanggalMasuk}
                onChange={(e) => handleInputChange("tanggalMasuk", e.target.value)}
                max={getTodayDate()}
                className={errors.tanggalMasuk ? "border-red-500" : ""}
              />
              {errors.tanggalMasuk && <p className="text-sm text-red-600">{errors.tanggalMasuk}</p>}
            </div>

            {/* Dokter */}
            <div className="space-y-2">
              <Label htmlFor="dokter">Dokter Penanggung Jawab *</Label>
              <Select
                value={formData.dokterPenanggungJawab}
                onValueChange={(value) => handleInputChange("dokterPenanggungJawab", value)}
              >
                <SelectTrigger className={errors.dokterPenanggungJawab ? "border-red-500" : ""}>
                  <SelectValue placeholder="Pilih dokter" />
                </SelectTrigger>
                <SelectContent>
                  {DOCTORS.map((doctor) => (
                    <SelectItem key={doctor} value={doctor}>
                      {doctor}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.dokterPenanggungJawab && <p className="text-sm text-red-600">{errors.dokterPenanggungJawab}</p>}
            </div>

            {/* Ruangan */}
            <div className="space-y-2 md:col-span-1">
              <Label htmlFor="ruangan">Ruangan *</Label>
              <Select value={formData.ruangan} onValueChange={(value) => handleInputChange("ruangan", value)}>
                <SelectTrigger className={errors.ruangan ? "border-red-500" : ""}>
                  <SelectValue placeholder="Pilih ruangan" />
                </SelectTrigger>
                <SelectContent>
                  {ROOMS.map((room) => (
                    <SelectItem key={room} value={room}>
                      {room}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.ruangan && <p className="text-sm text-red-600">{errors.ruangan}</p>}
            </div>
          </div>

          {/* Diagnosa */}
          <div className="space-y-2">
            <Label htmlFor="diagnosa">Diagnosa Masuk *</Label>
            <Textarea
              id="diagnosa"
              value={formData.diagnosaMasuk}
              onChange={(e) => handleInputChange("diagnosaMasuk", e.target.value)}
              placeholder="Masukkan diagnosa masuk pasien"
              rows={3}
              className={errors.diagnosaMasuk ? "border-red-500" : ""}
            />
            {errors.diagnosaMasuk && <p className="text-sm text-red-600">{errors.diagnosaMasuk}</p>}
          </div>

          <div className="flex justify-end gap-4 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setFormData({
                  nama: "",
                  nik: "",
                  diagnosaMasuk: "",
                  tanggalMasuk: "",
                  dokterPenanggungJawab: "",
                  ruangan: "",
                })
                setErrors({})
                setSubmitStatus("idle")
              }}
              disabled={isLoading}
            >
              Reset Form
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Mendaftarkan...
                </>
              ) : (
                <>
                  <UserPlus className="mr-2 h-4 w-4" />
                  Daftarkan Pasien
                </>
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
