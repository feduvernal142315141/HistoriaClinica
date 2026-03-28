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
import { cn } from "@/lib/utils/utils"
import type { Budget } from "@/lib/clinical-history/types"
import {
  Calendar,
  CheckCircle2,
  Clock,
  Copy,
  Download,
  Eye,
  MoreVertical,
  Pen,
  Plus,
  Printer,
  Receipt,
} from "lucide-react"
import { budgetStatusConfig, formatCurrency, formatDate } from "./budget-domain"

interface BudgetsTabContentProps {
  budgets: Budget[]
  onOpenCreateBudget: () => void
  onSelectBudget: (budget: Budget) => void
}

export function BudgetsTabContent({
  budgets,
  onOpenCreateBudget,
  onSelectBudget,
}: BudgetsTabContentProps) {
  return (
    <TabsContent value="budgets" className="mt-0">
      <Card className="card-premium">
        <CardContent className="p-0">
          <ScrollArea className="h-[520px]">
            <div className="divide-y divide-border">
              {budgets.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-4">
                    <Receipt className="h-8 w-8 text-muted-foreground/50" />
                  </div>
                  <p className="text-lg font-semibold text-foreground mb-1">No hay presupuestos</p>
                  <p className="text-sm text-muted-foreground mb-4">Crea tu primer presupuesto para este paciente</p>
                  <Button
                    variant="outline"
                    size="sm"
                    className="gap-2 rounded-xl btn-outline-secondary"
                    onClick={onOpenCreateBudget}
                  >
                    <Plus className="h-4 w-4" />
                    Crear Presupuesto
                  </Button>
                </div>
              ) : (
                budgets.map((budget, index) => {
                  const status = budgetStatusConfig[budget.status]
                  const StatusIcon = status.icon
                  const paidPercentage = (budget.paidAmount / budget.total) * 100

                  return (
                    <div
                      key={budget.id}
                      className="group p-5 hover:bg-muted/30 transition-all duration-200 cursor-pointer animate-fade-in"
                      style={{ animationDelay: `${index * 50}ms` }}
                      onClick={() => onSelectBudget(budget)}
                    >
                      <div className="flex items-start gap-4">
                        <div
                          className={cn(
                            "p-3 rounded-xl transition-transform group-hover:scale-105",
                            budget.status === "approved"
                              ? "bg-success/10"
                              : budget.status === "proposed"
                                ? "bg-info/10"
                                : "bg-muted"
                          )}
                        >
                          <Receipt
                            className={cn(
                              "h-5 w-5",
                              budget.status === "approved"
                                ? "text-success"
                                : budget.status === "proposed"
                                  ? "text-info"
                                  : "text-muted-foreground"
                            )}
                          />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <div className="flex items-center gap-2.5">
                                <h4 className="font-semibold text-foreground">
                                  Presupuesto #{budget.id.slice(-6).toUpperCase()}
                                </h4>
                                <Badge variant={status.variant} className="rounded-lg">
                                  <StatusIcon className="h-3 w-3 mr-1" />
                                  {status.label}
                                </Badge>
                              </div>
                              <p className="text-sm text-muted-foreground mt-0.5">
                                {budget.items.length} tratamientos incluidos
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="text-2xl font-bold text-foreground tracking-tight">
                                {formatCurrency(budget.total)}
                              </p>
                              {budget.discount > 0 && (
                                <p className="text-xs text-success font-medium">-{budget.discount}% descuento</p>
                              )}
                            </div>
                          </div>

                          {budget.status === "approved" && (
                            <div className="mt-4">
                              <div className="flex items-center justify-between text-xs mb-2">
                                <span className="text-muted-foreground font-medium">Progreso de pago</span>
                                <span className="font-semibold text-foreground">
                                  {formatCurrency(budget.paidAmount)} / {formatCurrency(budget.total)}
                                </span>
                              </div>
                              <Progress value={paidPercentage} variant="success" className="h-2" />
                            </div>
                          )}

                          <div className="flex flex-wrap items-center gap-4 mt-4 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1.5">
                              <Calendar className="h-3.5 w-3.5" />
                              Creado: {formatDate(budget.createdAt)}
                            </span>
                            {budget.validUntil && (
                              <span className="flex items-center gap-1.5">
                                <Clock className="h-3.5 w-3.5" />
                                Valido hasta: {formatDate(budget.validUntil)}
                              </span>
                            )}
                            {budget.approvedAt && (
                              <span className="flex items-center gap-1.5 text-success">
                                <CheckCircle2 className="h-3.5 w-3.5" />
                                Aprobado: {formatDate(budget.approvedAt)}
                              </span>
                            )}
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
                            {budget.status === "proposed" && (
                              <>
                                <DropdownMenuItem className="rounded-lg">
                                  <Pen className="h-4 w-4 mr-2" />
                                  Editar
                                </DropdownMenuItem>
                                <DropdownMenuItem className="text-success rounded-lg">
                                  <CheckCircle2 className="h-4 w-4 mr-2" />
                                  Marcar como Aprobado
                                </DropdownMenuItem>
                              </>
                            )}
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="rounded-lg">
                              <Printer className="h-4 w-4 mr-2" />
                              Imprimir
                            </DropdownMenuItem>
                            <DropdownMenuItem className="rounded-lg">
                              <Download className="h-4 w-4 mr-2" />
                              Descargar PDF
                            </DropdownMenuItem>
                            <DropdownMenuItem className="rounded-lg">
                              <Copy className="h-4 w-4 mr-2" />
                              Duplicar
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>

                      <div className="mt-4 ml-16 flex flex-wrap gap-2">
                        {budget.items.slice(0, 3).map((item) => (
                          <Badge
                            key={item.treatmentId}
                            variant="outline"
                            className="text-xs rounded-lg bg-muted/50"
                          >
                            {item.description}
                          </Badge>
                        ))}
                        {budget.items.length > 3 && (
                          <Badge variant="secondary" className="text-xs rounded-lg">
                            +{budget.items.length - 3} mas
                          </Badge>
                        )}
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
