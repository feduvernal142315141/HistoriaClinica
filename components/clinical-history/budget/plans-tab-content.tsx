"use client"

import {
  Badge,
  Button,
  Card,
  CardContent,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  Progress,
  ScrollArea,
  TabsContent,
} from "@/components/ui"
import type { DentalTreatment, TreatmentPlan } from "@/lib/clinical-history/types"
import { cn } from "@/lib/utils/utils"
import {
  ArrowRight,
  Calendar,
  Download,
  Eye,
  FileText,
  MoreVertical,
  Pen,
  Plus,
  Receipt,
  User,
} from "lucide-react"
import { formatDate, treatmentPlanStatusConfig } from "./budget-domain"

interface PlansTabContentProps {
  treatmentPlans: TreatmentPlan[]
  treatments: DentalTreatment[]
  onOpenCreatePlan: () => void
}

export function PlansTabContent({
  treatmentPlans,
  treatments,
  onOpenCreatePlan,
}: PlansTabContentProps) {
  return (
    <TabsContent value="plans" className="mt-0">
      <Card className="card-premium">
        <CardContent className="p-0">
          <ScrollArea className="h-[520px]">
            <div className="divide-y divide-border">
              {treatmentPlans.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-4">
                    <FileText className="h-8 w-8 text-muted-foreground/50" />
                  </div>
                  <p className="text-lg font-semibold text-foreground mb-1">No hay planes de tratamiento</p>
                  <p className="text-sm text-muted-foreground mb-4">Crea un plan para organizar los tratamientos</p>
                  <Button
                    variant="outline"
                    size="sm"
                    className="gap-2 rounded-xl btn-outline-secondary"
                    onClick={onOpenCreatePlan}
                  >
                    <Plus className="h-4 w-4" />
                    Crear Plan
                  </Button>
                </div>
              ) : (
                treatmentPlans.map((plan, index) => {
                  const completedCount = plan.treatments.filter((treatment) => treatment.status === "completed").length
                  const progressPercentage = (completedCount / plan.treatments.length) * 100
                  const status = treatmentPlanStatusConfig[plan.status]

                  return (
                    <div
                      key={plan.id}
                      className="group p-5 hover:bg-muted/30 transition-all duration-200 animate-fade-in"
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <div className="flex items-start gap-4">
                        <div className="p-3 rounded-xl bg-primary/10 transition-transform group-hover:scale-105">
                          <FileText className="h-5 w-5 text-primary" />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <h4 className="font-semibold text-foreground">{plan.name}</h4>
                              {plan.description && (
                                <p className="text-sm text-muted-foreground mt-0.5 line-clamp-1">
                                  {plan.description}
                                </p>
                              )}
                            </div>
                            <Badge variant={status.variant} className="rounded-lg">
                              {status.label}
                            </Badge>
                          </div>

                          <div className="mt-4">
                            <div className="flex items-center justify-between text-xs mb-2">
                              <span className="text-muted-foreground font-medium">Progreso</span>
                              <span className="font-semibold text-foreground">
                                {completedCount} / {plan.treatments.length} tratamientos
                              </span>
                            </div>
                            <Progress value={progressPercentage} className="h-2" />
                          </div>

                          <div className="mt-4 flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
                            {plan.treatments.slice(0, 5).map((treatment, idx) => (
                              <div key={treatment.treatmentId} className="flex items-center">
                                <div
                                  className={cn(
                                    "px-2.5 py-1.5 rounded-lg text-xs whitespace-nowrap font-medium",
                                    treatment.status === "completed"
                                      ? "bg-success/10 text-success"
                                      : treatment.status === "in_progress"
                                        ? "bg-info/10 text-info"
                                        : "bg-muted text-muted-foreground"
                                  )}
                                >
                                  {idx + 1}. Pieza {treatments.find((item) => item.id === treatment.treatmentId)?.toothNumbers[0] || "?"}
                                </div>
                                {idx < plan.treatments.length - 1 && idx < 4 && (
                                  <ArrowRight className="h-3 w-3 mx-1.5 text-muted-foreground/50 shrink-0" />
                                )}
                              </div>
                            ))}
                            {plan.treatments.length > 5 && (
                              <Badge variant="secondary" className="text-xs ml-1 rounded-lg">
                                +{plan.treatments.length - 5}
                              </Badge>
                            )}
                          </div>

                          <div className="flex items-center gap-4 mt-4 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1.5">
                              <Calendar className="h-3.5 w-3.5" />
                              {formatDate(plan.createdAt)}
                            </span>
                            <span className="flex items-center gap-1.5">
                              <User className="h-3.5 w-3.5" />
                              {plan.createdBy}
                            </span>
                          </div>
                        </div>

                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                              onClick={(event) => event.stopPropagation()}
                            >
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="rounded-xl w-48">
                            <DropdownMenuItem className="rounded-lg">
                              <Eye className="h-4 w-4 mr-2" />
                              Ver Detalle
                            </DropdownMenuItem>
                            <DropdownMenuItem className="rounded-lg">
                              <Pen className="h-4 w-4 mr-2" />
                              Editar Plan
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="rounded-lg">
                              <Receipt className="h-4 w-4 mr-2" />
                              Generar Presupuesto
                            </DropdownMenuItem>
                            <DropdownMenuItem className="rounded-lg">
                              <Download className="h-4 w-4 mr-2" />
                              Exportar PDF
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>
                  )
                })
              )}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>
    </TabsContent>
  )
}
