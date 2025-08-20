"use client"

import { useState, useEffect, useCallback } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { RetryError } from "@/components/retry-error"
import {
  Users,
  Search,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  UserPlus,
  Calendar,
  User,
  Stethoscope,
  MapPin,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import { PatientService } from "@/lib/patient-service"
import type { Patient, PatientFilters, SortField, SortOrder } from "@/types/patient"

interface PatientListProps {
  onAddPatient: () => void
}

export default function PatientList({ onAddPatient }: PatientListProps) {
  const [patients, setPatients] = useState<Patient[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [totalPatients, setTotalPatients] = useState(0)
  const [totalPages, setTotalPages] = useState(0)
  const [currentPage, setCurrentPage] = useState(1)

  const [filters, setFilters] = useState<PatientFilters>({
    search: "",
    sortField: "tanggalMasuk",
    sortOrder: "desc",
    page: 1,
    limit: 5,
  })

  const fetchPatients = useCallback(async () => {
    setIsLoading(true)
    setError(null)

    try {
      const result = await PatientService.getAllPatients(filters)
      setPatients(result.patients)
      setTotalPatients(result.total)
      setTotalPages(result.totalPages)
      setCurrentPage(result.page)
    } catch (err) {
      console.error("Error fetching patients:", err)
      setError("Gagal memuat data pasien. Silakan coba lagi.")
    } finally {
      setIsLoading(false)
    }
  }, [filters])

  useEffect(() => {
    fetchPatients()
  }, [fetchPatients])

  const handleSearchChange = (value: string) => {
    setFilters((prev) => ({
      ...prev,
      search: value,
      page: 1,
    }))
  }

  const handleSortChange = (field: SortField) => {
    setFilters((prev) => ({
      ...prev,
      sortField: field,
      sortOrder: prev.sortField === field && prev.sortOrder === "asc" ? "desc" : "asc",
      page: 1,
    }))
  }

  const handlePageChange = (page: number) => {
    setFilters((prev) => ({
      ...prev,
      page,
    }))
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    })
  }

  const getRoomBadgeVariant = (room: string) => {
    if (room.startsWith("VIP")) return "default"
    if (room.startsWith("ICU") || room.startsWith("ICCU")) return "destructive"
    if (room.startsWith("Kelas-1")) return "secondary"
    return "outline"
  }

  const getSortIcon = (field: SortField) => {
    if (filters.sortField !== field) {
      return <ArrowUpDown className="h-4 w-4" />
    }
    return filters.sortOrder === "asc" ? <ArrowUp className="h-4 w-4" /> : <ArrowDown className="h-4 w-4" />
  }

  const LoadingSkeleton = () => (
    <div className="space-y-4">
      {Array.from({ length: 5 }).map((_, index) => (
        <div key={index} className="flex items-center space-x-4 p-4 border rounded-lg animate-pulse">
          <div className="h-12 w-12 bg-muted rounded-full" />
          <div className="space-y-2 flex-1">
            <div className="h-4 bg-muted rounded w-[200px]" />
            <div className="h-4 bg-muted rounded w-[150px]" />
          </div>
          <div className="space-y-2">
            <div className="h-4 bg-muted rounded w-[100px]" />
            <div className="h-4 bg-muted rounded w-[80px]" />
          </div>
        </div>
      ))}
      <div className="text-center py-4">
        <div className="inline-flex items-center gap-2 text-sm text-muted-foreground">
          <div className="h-2 w-2 bg-primary rounded-full animate-bounce" />
          <div className="h-2 w-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "0.1s" }} />
          <div className="h-2 w-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "0.2s" }} />
          <span className="ml-2">Memuat data pasien...</span>
        </div>
      </div>
    </div>
  )

  const EmptyState = () => (
    <div className="text-center py-12">
      <Users className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
      <h3 className="text-lg font-semibold text-foreground mb-2">
        {filters.search ? "Tidak ada pasien ditemukan" : "Belum ada pasien"}
      </h3>
      <p className="text-muted-foreground mb-6">
        {filters.search
          ? `Tidak ada pasien yang cocok dengan pencarian "${filters.search}"`
          : "Belum ada pasien yang terdaftar dalam sistem rawat inap"}
      </p>
      <Button onClick={onAddPatient} className="flex items-center gap-2">
        <UserPlus className="h-4 w-4" />
        Tambah Pasien Baru
      </Button>
    </div>
  )

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Daftar Pasien Aktif
            {!isLoading && (
              <Badge variant="secondary" className="ml-2">
                {totalPatients} pasien
              </Badge>
            )}
          </CardTitle>
          <Button onClick={onAddPatient} className="flex items-center gap-2">
            <UserPlus className="h-4 w-4" />
            Tambah Pasien
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {/* Search and Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Cari berdasarkan nama atau NIK..."
              value={filters.search}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select
            value={`${filters.sortField}-${filters.sortOrder}`}
            onValueChange={(value) => {
              const [field, order] = value.split("-") as [SortField, SortOrder]
              setFilters((prev) => ({ ...prev, sortField: field, sortOrder: order, page: 1 }))
            }}
          >
            <SelectTrigger className="w-full sm:w-[200px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="nama-asc">Nama A-Z</SelectItem>
              <SelectItem value="nama-desc">Nama Z-A</SelectItem>
              <SelectItem value="tanggalMasuk-desc">Terbaru</SelectItem>
              <SelectItem value="tanggalMasuk-asc">Terlama</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Error State */}
        {error && (
          <RetryError title="Gagal Memuat Data Pasien" message={error} onRetry={fetchPatients} isRetrying={isLoading} />
        )}

        {/* Loading State */}
        {isLoading && <LoadingSkeleton />}

        {/* Empty State */}
        {!isLoading && patients.length === 0 && <EmptyState />}

        {/* Table */}
        {!isLoading && patients.length > 0 && (
          <>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>
                      <Button
                        variant="ghost"
                        onClick={() => handleSortChange("nama")}
                        className="h-auto p-0 font-semibold hover:bg-transparent"
                      >
                        <User className="h-4 w-4 mr-2" />
                        Pasien
                        {getSortIcon("nama")}
                      </Button>
                    </TableHead>
                    <TableHead>
                      <div className="flex items-center gap-2">
                        <Stethoscope className="h-4 w-4" />
                        Diagnosa & Dokter
                      </div>
                    </TableHead>
                    <TableHead>
                      <Button
                        variant="ghost"
                        onClick={() => handleSortChange("tanggalMasuk")}
                        className="h-auto p-0 font-semibold hover:bg-transparent"
                      >
                        <Calendar className="h-4 w-4 mr-2" />
                        Tanggal Masuk
                        {getSortIcon("tanggalMasuk")}
                      </Button>
                    </TableHead>
                    <TableHead>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        Ruangan
                      </div>
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {patients.map((patient) => (
                    <TableRow key={patient.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium text-foreground">{patient.nama}</div>
                          <div className="text-sm text-muted-foreground">NIK: {patient.nik}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium text-foreground mb-1">{patient.diagnosaMasuk}</div>
                          <div className="text-sm text-muted-foreground">{patient.dokterPenanggungJawab}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">
                          <div className="font-medium">{formatDate(patient.tanggalMasuk)}</div>
                          <div className="text-muted-foreground">
                            {Math.ceil((Date.now() - new Date(patient.tanggalMasuk).getTime()) / (1000 * 60 * 60 * 24))}{" "}
                            hari
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={getRoomBadgeVariant(patient.ruangan)}>{patient.ruangan}</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-between mt-6">
                <div className="text-sm text-muted-foreground">
                  Menampilkan {(currentPage - 1) * filters.limit + 1} -{" "}
                  {Math.min(currentPage * filters.limit, totalPatients)} dari {totalPatients} pasien
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Sebelumnya
                  </Button>
                  <div className="flex items-center gap-1">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                      <Button
                        key={page}
                        variant={page === currentPage ? "default" : "outline"}
                        size="sm"
                        onClick={() => handlePageChange(page)}
                        className="w-8 h-8 p-0"
                      >
                        {page}
                      </Button>
                    ))}
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                  >
                    Selanjutnya
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}
          </>
        )}
      </CardContent>
    </Card>
  )
}
