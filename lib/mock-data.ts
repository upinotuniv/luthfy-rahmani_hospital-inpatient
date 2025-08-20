import type { Patient } from "@/types/patient"

export const mockPatients: Patient[] = [
  {
    id: "1",
    nama: "Ahmad Wijaya",
    nik: "3201234567890123",
    diagnosaMasuk: "Hipertensi",
    tanggalMasuk: "2024-01-15",
    dokterPenanggungJawab: "Dr. Sarah Putri, Sp.PD",
    ruangan: "VIP-101",
    createdAt: "2024-01-15T08:30:00Z",
  },
  {
    id: "2",
    nama: "Siti Nurhaliza",
    nik: "3301234567890124",
    diagnosaMasuk: "Diabetes Mellitus Tipe 2",
    tanggalMasuk: "2024-01-16",
    dokterPenanggungJawab: "Dr. Budi Santoso, Sp.PD",
    ruangan: "Kelas-1-205",
    createdAt: "2024-01-16T10:15:00Z",
  },
  {
    id: "3",
    nama: "Rudi Hartono",
    nik: "3401234567890125",
    diagnosaMasuk: "Pneumonia",
    tanggalMasuk: "2024-01-17",
    dokterPenanggungJawab: "Dr. Lisa Andriani, Sp.P",
    ruangan: "Kelas-2-310",
    createdAt: "2024-01-17T14:20:00Z",
  },
  {
    id: "4",
    nama: "Maya Sari",
    nik: "3501234567890126",
    diagnosaMasuk: "Gastritis Akut",
    tanggalMasuk: "2024-01-18",
    dokterPenanggungJawab: "Dr. Andi Pratama, Sp.PD",
    ruangan: "VIP-102",
    createdAt: "2024-01-18T09:45:00Z",
  },
  {
    id: "5",
    nama: "Bambang Suryadi",
    nik: "3601234567890127",
    diagnosaMasuk: "Stroke Iskemik",
    tanggalMasuk: "2024-01-19",
    dokterPenanggungJawab: "Dr. Indira Sari, Sp.S",
    ruangan: "ICU-001",
    createdAt: "2024-01-19T16:30:00Z",
  },
  {
    id: "6",
    nama: "Dewi Lestari",
    nik: "3701234567890128",
    diagnosaMasuk: "Appendisitis Akut",
    tanggalMasuk: "2024-01-20",
    dokterPenanggungJawab: "Dr. Rizki Pratama, Sp.B",
    ruangan: "Kelas-1-208",
    createdAt: "2024-01-20T11:00:00Z",
  },
  {
    id: "7",
    nama: "Hendra Kusuma",
    nik: "3801234567890129",
    diagnosaMasuk: "Infark Miokard Akut",
    tanggalMasuk: "2024-01-21",
    dokterPenanggungJawab: "Dr. Sari Wulandari, Sp.JP",
    ruangan: "ICCU-002",
    createdAt: "2024-01-21T07:15:00Z",
  },
  {
    id: "8",
    nama: "Ratna Dewi",
    nik: "3901234567890130",
    diagnosaMasuk: "Bronkitis Kronis",
    tanggalMasuk: "2024-01-22",
    dokterPenanggungJawab: "Dr. Agus Setiawan, Sp.P",
    ruangan: "Kelas-2-315",
    createdAt: "2024-01-22T13:45:00Z",
  },
]

// Simulate API delay
export const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export const fetchPatients = async (): Promise<Patient[]> => {
  await delay(500)
  return mockPatients
}
