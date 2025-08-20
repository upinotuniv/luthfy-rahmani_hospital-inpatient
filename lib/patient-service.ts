import type { Patient, PatientFormData, PatientFilters } from "@/types/patient"
import { fetchPatients, delay } from "./mock-data"

export class PatientService {
  private static patients: Patient[] = []

  static async getAllPatients(filters?: Partial<PatientFilters>): Promise<{
    patients: Patient[]
    total: number
    page: number
    totalPages: number
  }> {
    await delay(500)

    if (this.patients.length === 0) {
      this.patients = await fetchPatients()
    }

    let filteredPatients = [...this.patients]

    // Search filter
    if (filters?.search) {
      const searchTerm = filters.search.toLowerCase()
      filteredPatients = filteredPatients.filter(
        (patient) => patient.nama.toLowerCase().includes(searchTerm) || patient.nik.includes(searchTerm),
      )
    }

    // Sort
    if (filters?.sortField) {
      filteredPatients.sort((a, b) => {
        const aValue = filters.sortField === "nama" ? a.nama : a.tanggalMasuk
        const bValue = filters.sortField === "nama" ? b.nama : b.tanggalMasuk

        const comparison = aValue.localeCompare(bValue)
        return filters.sortOrder === "desc" ? -comparison : comparison
      })
    }

    // Pagination
    const page = filters?.page || 1
    const limit = filters?.limit || 10
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const paginatedPatients = filteredPatients.slice(startIndex, endIndex)

    return {
      patients: paginatedPatients,
      total: filteredPatients.length,
      page,
      totalPages: Math.ceil(filteredPatients.length / limit),
    }
  }

  static async addPatient(patientData: PatientFormData): Promise<Patient> {
    await delay(500)

    const newPatient: Patient = {
      id: Date.now().toString(),
      ...patientData,
      createdAt: new Date().toISOString(),
    }

    this.patients.unshift(newPatient)
    return newPatient
  }
}
