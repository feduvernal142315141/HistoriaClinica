"use client";

import {
  Button,
  Badge,
  Skeleton,
  Avatar,
  AvatarFallback,
  AvatarImage,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui";
import type { PatientClinical, ClinicalAlert, AlertSeverity } from "@/lib/clinical-history/types";
import {
  ArrowLeft,
  AlertTriangle,
  AlertCircle,
  Info,
  Phone,
  Plus,
  FileText,
  Image as ImageIcon,
  Receipt,
  ChevronDown,
  Shield,
  Droplet,
  Pill,
  Baby,
  Syringe,
  Bug,
  Mail,
  Copy,
} from "lucide-react";
import { cn } from "@/lib/utils/utils";
import { toast } from "sonner";

interface PatientHeaderProps {
  patient: PatientClinical | null;
  isLoading?: boolean;
  onClose?: () => void;
  onQuickAction?: (action: string) => void;
}

const alertTypeIcons: Record<ClinicalAlert["type"], React.ComponentType<{ className?: string }>> = {
  allergy: Pill,
  disease: Shield,
  medication: Syringe,
  pregnancy: Baby,
  anticoagulant: Droplet,
  infectious: Bug,
};

const severityConfig: Record<AlertSeverity, { 
  variantClass: string;
  pulseClass: string;
}> = {
  critical: {
    variantClass: "badge-premium-danger",
    pulseClass: "animate-pulse",
  },
  warning: {
    variantClass: "badge-premium-warning",
    pulseClass: "",
  },
  info: {
    variantClass: "badge-premium-info",
    pulseClass: "",
  },
};

export function PatientHeader({ patient, isLoading, onClose, onQuickAction }: PatientHeaderProps) {
  if (isLoading) {
    return <PatientHeaderSkeleton onClose={onClose} />;
  }

  if (!patient) {
    return null;
  }

  const criticalAlerts = patient.alerts.filter((a) => a.severity === "critical");
  const warningAlerts = patient.alerts.filter((a) => a.severity === "warning");
  const infoAlerts = patient.alerts.filter((a) => a.severity === "info");

  const canTreat = criticalAlerts.length === 0 || criticalAlerts.every((a) => a.type !== "pregnancy");

  const handleCopy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      toast.success(`${label} copiado`);
    } catch {
      toast.error(`No se pudo copiar ${label.toLowerCase()}`);
    }
  };

  return (
    <TooltipProvider delayDuration={100}>
      <header className="border-b border-border bg-gradient-to-b from-white to-[#f8fafc] px-4 py-4 lg:px-6">
        <div className="relative flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-4">
            {onClose && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={onClose} 
                    className="shrink-0 rounded-xl hover:bg-muted"
                  >
                    <ArrowLeft className="h-5 w-5" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Volver</TooltipContent>
              </Tooltip>
            )}

            <Avatar className="h-14 w-14 border border-primary/15 shadow-sm">
              <AvatarImage src={patient.photoUrl} alt={patient.name} />
              <AvatarFallback className="bg-primary/10 text-primary font-semibold text-base">
                {patient.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")
                  .slice(0, 2)
                  .toUpperCase()}
              </AvatarFallback>
            </Avatar>

            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-xl font-semibold text-foreground truncate">
                  {patient.name}
                </h1>
                <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-mono text-muted-foreground">
                  {patient.id}
                </span>
              </div>
              
              <div className="mt-1 flex items-center gap-3 text-sm text-muted-foreground flex-wrap">
                <span>{patient.age} anos</span>
                <span className="text-border">·</span>
                <span>{patient.gender === "M" ? "M" : patient.gender === "F" ? "F" : "O"}</span>
                {patient.bloodType && (
                  <>
                    <span className="text-border">·</span>
                    <span className="font-medium">{patient.bloodType}</span>
                  </>
                )}
              </div>
              <div className="mt-2 flex items-center gap-2 text-sm">
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleCopy("Teléfono", patient.phone)}
                      className="h-8 w-8 rounded-full text-muted-foreground hover:bg-primary/10 hover:text-primary"
                    >
                      <Phone className="h-4 w-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Copiar teléfono</TooltipContent>
                </Tooltip>

                <span className="max-w-[180px] truncate text-muted-foreground">{patient.phone}</span>

                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleCopy("Email", patient.email)}
                      className="h-8 w-8 rounded-full text-muted-foreground hover:bg-primary/10 hover:text-primary"
                    >
                      <Mail className="h-4 w-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Copiar email</TooltipContent>
                </Tooltip>
                <span className="max-w-[220px] truncate text-muted-foreground">{patient.email}</span>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleCopy("Contacto", `${patient.phone} | ${patient.email}`)}
                      className="h-8 w-8 rounded-full text-muted-foreground hover:bg-primary/10 hover:text-primary"
                    >
                      <Copy className="h-4 w-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Copiar contacto completo</TooltipContent>
                </Tooltip>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap lg:flex-nowrap overflow-x-auto pb-1 lg:pb-0 scrollbar-none">
            {criticalAlerts.map((alert) => {
              const AlertIcon = alertTypeIcons[alert.type];
              const config = severityConfig.critical;
              return (
                <Tooltip key={alert.id}>
                  <TooltipTrigger asChild>
                    <Badge
                      className={cn(
                        "cursor-help gap-1.5 shrink-0 rounded-full px-3 py-1 text-xs",
                        config.variantClass,
                        config.pulseClass
                      )}
                    >
                      <AlertTriangle className="h-3.5 w-3.5" />
                      <AlertIcon className="h-3.5 w-3.5" />
                      <span className="truncate max-w-[100px]">{alert.title}</span>
                    </Badge>
                  </TooltipTrigger>
                  <TooltipContent side="bottom" className="max-w-xs p-3">
                    <div className="flex items-start gap-2">
                      <div className="p-1.5 rounded-lg bg-destructive/10">
                        <AlertTriangle className="h-4 w-4 text-destructive" />
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">{alert.title}</p>
                        <p className="text-sm text-muted-foreground mt-0.5">{alert.description}</p>
                      </div>
                    </div>
                  </TooltipContent>
                </Tooltip>
              );
            })}

            {warningAlerts.map((alert) => {
              const AlertIcon = alertTypeIcons[alert.type];
              return (
                <Tooltip key={alert.id}>
                  <TooltipTrigger asChild>
                    <Badge className="badge-premium-warning cursor-help gap-1.5 shrink-0 rounded-full px-3 py-1 text-xs">
                      <AlertCircle className="h-3.5 w-3.5" />
                      <AlertIcon className="h-3.5 w-3.5" />
                      <span className="truncate max-w-[100px]">{alert.title}</span>
                    </Badge>
                  </TooltipTrigger>
                  <TooltipContent side="bottom" className="max-w-xs p-3">
                    <div className="flex items-start gap-2">
                      <div className="p-1.5 rounded-lg bg-warning/15">
                        <AlertCircle className="h-4 w-4 text-warning" />
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">{alert.title}</p>
                        <p className="text-sm text-muted-foreground mt-0.5">{alert.description}</p>
                      </div>
                    </div>
                  </TooltipContent>
                </Tooltip>
              );
            })}

            {infoAlerts.length > 0 && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <Badge className="badge-premium-info cursor-help gap-1.5 shrink-0 rounded-full px-3 py-1 text-xs">
                    <Info className="h-3.5 w-3.5" />
                    <span>
                      {infoAlerts.length === 1
                        ? infoAlerts[0].title
                        : `${infoAlerts.length} notas`}
                    </span>
                  </Badge>
                </TooltipTrigger>
                <TooltipContent side="bottom" className="max-w-xs p-3">
                  <div className="space-y-2.5">
                    {infoAlerts.map((alert) => (
                      <div key={alert.id} className="flex items-start gap-2">
                        <div className="p-1 rounded-md bg-info/10">
                          <Info className="h-3.5 w-3.5 text-info" />
                        </div>
                        <div>
                          <p className="font-medium text-foreground text-sm">{alert.title}</p>
                          <p className="text-xs text-muted-foreground">{alert.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </TooltipContent>
              </Tooltip>
            )}

            {!canTreat && (
              <Badge className="badge-premium-danger gap-1.5 shrink-0 rounded-full px-3 py-1 text-xs animate-pulse">
                <AlertTriangle className="h-3.5 w-3.5" />
                Revisar antes de tratar
              </Badge>
            )}
          </div>

          <div className="flex items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button size="sm" className="btn-gradient-primary gap-1.5 rounded-full px-4">
                  <Plus className="h-4 w-4" />
                  <span className="hidden sm:inline">Acciones</span>
                  <ChevronDown className="h-3.5 w-3.5 opacity-50" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem 
                  onClick={() => onQuickAction?.("new-treatment")}
                  className="gap-2 cursor-pointer"
                >
                  <Syringe className="h-4 w-4" />
                  Nuevo Tratamiento
                </DropdownMenuItem>
                <DropdownMenuItem 
                  onClick={() => onQuickAction?.("new-evolution")}
                  className="gap-2 cursor-pointer"
                >
                  <FileText className="h-4 w-4" />
                  Nueva Evolucion
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem 
                  onClick={() => onQuickAction?.("add-radiograph")}
                  className="gap-2 cursor-pointer"
                >
                  <ImageIcon className="h-4 w-4" />
                  Adjuntar Radiografia
                </DropdownMenuItem>
                <DropdownMenuItem 
                  onClick={() => onQuickAction?.("view-budget")}
                  className="gap-2 cursor-pointer"
                >
                  <Receipt className="h-4 w-4" />
                  Ver Presupuesto
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {patient.insurancePlan && (
              <Badge variant="secondary" className="hidden gap-1.5 rounded-full px-3 py-1 md:flex">
                <Shield className="h-3 w-3" />
                <span className="truncate max-w-[80px]">{patient.insurancePlan}</span>
              </Badge>
            )}
          </div>
        </div>
      </header>
    </TooltipProvider>
  );
}

function PatientHeaderSkeleton({ onClose }: { onClose?: () => void }) {
  return (
    <header className="border-b border-border bg-white px-4 py-4 lg:px-6">
      <div className="flex items-center gap-4">
        {onClose && (
          <Button variant="ghost" size="icon" onClick={onClose}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
        )}
        <Skeleton className="h-14 w-14 rounded-full" />
        <div className="space-y-2 flex-1">
          <Skeleton className="h-6 w-52" />
          <Skeleton className="h-4 w-56" />
        </div>
        <Skeleton className="h-8 w-24" />
      </div>
    </header>
  );
}
