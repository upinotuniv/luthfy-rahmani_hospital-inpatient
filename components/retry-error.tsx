"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertCircle, RefreshCw, Wifi, WifiOff } from "lucide-react"

interface RetryErrorProps {
  title?: string
  message?: string
  onRetry: () => void
  isRetrying?: boolean
  showNetworkStatus?: boolean
}

export function RetryError({
  title = "Gagal Memuat Data",
  message = "Terjadi kesalahan saat memuat data. Silakan coba lagi.",
  onRetry,
  isRetrying = false,
  showNetworkStatus = true,
}: RetryErrorProps) {
  const isOnline = typeof navigator !== "undefined" ? navigator.onLine : true

  return (
    <Card className="max-w-md mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-destructive">
          <AlertCircle className="h-5 w-5" />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Alert className="border-red-200 bg-red-50">
          <AlertDescription className="text-red-800">{message}</AlertDescription>
        </Alert>

        {showNetworkStatus && (
          <div className="flex items-center gap-2 text-sm">
            {isOnline ? (
              <>
                <Wifi className="h-4 w-4 text-green-600" />
                <span className="text-green-600">Terhubung ke internet</span>
              </>
            ) : (
              <>
                <WifiOff className="h-4 w-4 text-red-600" />
                <span className="text-red-600">Tidak ada koneksi internet</span>
              </>
            )}
          </div>
        )}

        <Button onClick={onRetry} disabled={isRetrying} className="w-full flex items-center gap-2">
          <RefreshCw className={`h-4 w-4 ${isRetrying ? "animate-spin" : ""}`} />
          {isRetrying ? "Mencoba lagi..." : "Coba Lagi"}
        </Button>
      </CardContent>
    </Card>
  )
}
