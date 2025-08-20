"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Users,
  UserPlus,
  Home,
  ChevronRight,
  Keyboard,
  MailIcon,
  GlobeIcon,
  PhoneIcon,
} from "lucide-react";
import PatientForm from "@/components/patient-form";
import PatientList from "@/components/patient-list";
import Link from "next/link";

type ActiveView = "list" | "form";

export default function HomePage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [activeView, setActiveView] = useState<ActiveView>("list");

  useEffect(() => {
    const view = searchParams.get("view") as ActiveView;
    if (view === "form" || view === "list") {
      setActiveView(view);
    }
  }, [searchParams]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.altKey) {
        switch (event.key) {
          case "1":
            event.preventDefault();
            handleViewChange("list");
            break;
          case "2":
            event.preventDefault();
            handleViewChange("form");
            break;
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleViewChange = (view: ActiveView) => {
    setActiveView(view);
    const url = new URL(window.location.href);
    url.searchParams.set("view", view);
    router.push(url.pathname + url.search, { scroll: false });
  };

  const getBreadcrumbs = () => {
    const breadcrumbs = [
      { label: "Sistem Rawat Inap", icon: Home, active: false },
    ];

    if (activeView === "list") {
      breadcrumbs.push({
        label: "Daftar Pasien Aktif",
        icon: Users,
        active: true,
      });
    } else {
      breadcrumbs.push({
        label: "Formulir Pasien Masuk",
        icon: UserPlus,
        active: true,
      });
    }

    return breadcrumbs;
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto py-8 px-4 max-w-7xl">
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">
                Sistem Rawat Inap
              </h1>
              <p className="text-muted-foreground">
                Modul Pasien Masuk - PT Data Integrasi Inovasi
              </p>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Keyboard className="h-4 w-4" />
              <span>Alt+1: Daftar | Alt+2: Form</span>
            </div>
          </div>

          <nav className="flex items-center space-x-2 text-sm text-muted-foreground mb-6">
            {getBreadcrumbs().map((crumb, index) => (
              <div key={crumb.label} className="flex items-center">
                {index > 0 && <ChevronRight className="h-4 w-4 mx-2" />}
                <div
                  className={`flex items-center gap-2 ${
                    crumb.active ? "text-foreground font-medium" : ""
                  }`}
                >
                  <crumb.icon className="h-4 w-4" />
                  {crumb.label}
                </div>
              </div>
            ))}
          </nav>
        </div>

        <div className="mb-8">
          <Card>
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Users className="h-5 w-5" />
                Navigasi
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  variant={activeView === "list" ? "default" : "outline"}
                  onClick={() => handleViewChange("list")}
                  className="flex items-center gap-2 justify-start sm:justify-center"
                  size="lg"
                >
                  <Users className="h-4 w-4" />
                  Daftar Pasien Aktif
                  {activeView === "list" && (
                    <Badge variant="secondary" className="ml-2">
                      Aktif
                    </Badge>
                  )}
                </Button>
                <Button
                  variant={activeView === "form" ? "default" : "outline"}
                  onClick={() => handleViewChange("form")}
                  className="flex items-center gap-2 justify-start sm:justify-center"
                  size="lg"
                >
                  <UserPlus className="h-4 w-4" />
                  Formulir Pasien Masuk
                  {activeView === "form" && (
                    <Badge variant="secondary" className="ml-2">
                      Aktif
                    </Badge>
                  )}
                </Button>
              </div>
              <Separator className="my-4" />
              <div className="text-sm text-muted-foreground">
                <p className="mb-2">
                  <strong>Daftar Pasien:</strong> Lihat semua pasien rawat inap
                  dengan fitur pencarian, sorting, dan pagination
                </p>
                <p>
                  <strong>Formulir Pasien:</strong> Daftarkan pasien baru dengan
                  validasi lengkap dan data yang diperlukan
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="transition-all duration-300 ease-in-out">
          {activeView === "list" && (
            <div className="animate-in fade-in-0 slide-in-from-right-4 duration-300">
              <PatientList onAddPatient={() => handleViewChange("form")} />
            </div>
          )}
          {activeView === "form" && (
            <div className="animate-in fade-in-0 slide-in-from-left-4 duration-300">
              <PatientForm onSuccess={() => handleViewChange("list")} />
            </div>
          )}
        </div>

        <footer className="mt-12 pt-8 border-t border-border">
          <div className="text-center text-sm text-muted-foreground">
            <p className="mb-2">
              © 2025 PT Data Integrasi Inovasi - Sistem Rawat Inap
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="flex gap-1">
                <MailIcon size={20} /> admin@dataintegrasiinovasi.net
              </div>
              <div className="flex gap-1">
                <GlobeIcon size={20} />{" "}
                <Link href="https://nuha.care">https://nuha.care</Link>
              </div>
              <div className="flex gap-1">
                <PhoneIcon size={20} /> 081929599888
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
