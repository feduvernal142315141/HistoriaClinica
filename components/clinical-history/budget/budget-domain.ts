import type { LucideIcon } from "lucide-react"
import { CheckCircle2, Clock, FileText, XCircle } from "lucide-react"
import type { BudgetStatus, TreatmentPlan } from "@/lib/clinical-history/types"

interface BudgetStatusConfig {
  label: string
  variant: "info" | "success" | "destructive" | "secondary"
  icon: LucideIcon
}

export const budgetStatusConfig: Record<BudgetStatus, BudgetStatusConfig> = {
  proposed: {
    label: "Propuesto",
    variant: "info",
    icon: FileText,
  },
  approved: {
    label: "Aprobado",
    variant: "success",
    icon: CheckCircle2,
  },
  rejected: {
    label: "Rechazado",
    variant: "destructive",
    icon: XCircle,
  },
  expired: {
    label: "Expirado",
    variant: "secondary",
    icon: Clock,
  },
}

type TreatmentPlanStatus = TreatmentPlan["status"]

export const treatmentPlanStatusConfig: Record<
  TreatmentPlanStatus,
  { label: string; variant: "success" | "info" | "secondary" }
> = {
  active: {
    label: "Activo",
    variant: "success",
  },
  completed: {
    label: "Completado",
    variant: "info",
  },
  pending: {
    label: "Pendiente",
    variant: "secondary",
  },
  cancelled: {
    label: "Pendiente",
    variant: "secondary",
  },
}

export const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
  }).format(amount)

export const formatDate = (dateString: string) =>
  new Date(dateString).toLocaleDateString("es-ES", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  })

export const getPatientRef = (patientId: string) => patientId.slice(-6).toUpperCase()
