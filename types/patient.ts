export interface Patient {
  id: string
  nama: string
  nik: string
  diagnosaMasuk: string
  tanggalMasuk: string
  dokterPenanggungJawab: string
  ruangan: string
  createdAt: string
}

export interface PatientFormData {
  nama: string
  nik: string
  diagnosaMasuk: string
  tanggalMasuk: string
  dokterPenanggungJawab: string
  ruangan: string
}

export type SortField = "nama" | "tanggalMasuk"
export type SortOrder = "asc" | "desc"

export interface PatientFilters {
  search: string
  sortField: SortField
  sortOrder: SortOrder
  page: number
  limit: number
}
