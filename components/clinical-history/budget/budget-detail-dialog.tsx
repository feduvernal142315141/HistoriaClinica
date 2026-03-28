"use client"

import {
  Badge,
  Button,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  Progress,
  ScrollArea,
} from "@/components/ui"
import type { Budget } from "@/lib/clinical-history/types"
import { CheckCircle2, Download, Printer, Receipt } from "lucide-react"
import { budgetStatusConfig, formatCurrency, formatDate } from "./budget-domain"

interface BudgetDetailDialogProps {
  selectedBudget: Budget | null
  onOpenChange: (isOpen: boolean) => void
  onBudgetApprove?: (budgetId: string) => void
}

export function BudgetDetailDialog({
  selectedBudget,
  onOpenChange,
  onBudgetApprove,
}: BudgetDetailDialogProps) {
  return (
    <Dialog open={!!selectedBudget} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[85vh] rounded-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Receipt className="h-5 w-5 text-primary" />
            Detalle de Presupuesto
          </DialogTitle>
        </DialogHeader>
        {selectedBudget && (
          <ScrollArea className="max-h-[65vh]">
            <div className="space-y-6 py-4 pr-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Presupuesto</p>
                  <p className="text-xl font-bold text-foreground">#{selectedBudget.id.slice(-6).toUpperCase()}</p>
                </div>
                <Badge variant={budgetStatusConfig[selectedBudget.status].variant} className="rounded-lg">
                  {budgetStatusConfig[selectedBudget.status].label}
                </Badge>
              </div>

              <div className="grid grid-cols-3 gap-4 p-4 bg-muted/30 rounded-xl">
                <div>
                  <p className="text-xs text-muted-foreground font-medium">Fecha de Creacion</p>
                  <p className="text-sm font-semibold text-foreground mt-0.5">{formatDate(selectedBudget.createdAt)}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-medium">Valido Hasta</p>
                  <p className="text-sm font-semibold text-foreground mt-0.5">
                    {selectedBudget.validUntil
                      ? formatDate(selectedBudget.validUntil)
                      : "Sin fecha limite"}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-medium">Creado Por</p>
                  <p className="text-sm font-semibold text-foreground mt-0.5">{selectedBudget.createdBy}</p>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-foreground mb-3">Tratamientos Incluidos</h4>
                <div className="border border-border rounded-xl divide-y divide-border overflow-hidden">
                  {selectedBudget.items.map((item) => (
                    <div key={item.treatmentId} className="flex items-center justify-between p-4 hover:bg-muted/30 transition-colors">
                      <div>
                        <p className="text-sm font-medium text-foreground">{item.description}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">Pieza {item.toothNumber || "General"}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-semibold text-foreground">{formatCurrency(item.finalPrice)}</p>
                        {item.discount > 0 && <p className="text-xs text-destructive">-{item.discount}%</p>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="h-px bg-border" />

              <div className="space-y-3 p-4 bg-muted/30 rounded-xl">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium text-foreground">{formatCurrency(selectedBudget.subtotal)}</span>
                </div>
                {selectedBudget.discount > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Descuento ({selectedBudget.discount}%)</span>
                    <span className="text-destructive font-medium">
                      -{formatCurrency(selectedBudget.subtotal * (selectedBudget.discount / 100))}
                    </span>
                  </div>
                )}
                <div className="h-px bg-border" />
                <div className="flex justify-between text-xl font-bold">
                  <span className="text-foreground">Total</span>
                  <span className="text-primary">{formatCurrency(selectedBudget.total)}</span>
                </div>
              </div>

              {selectedBudget.status === "approved" && (
                <div className="p-4 bg-success/5 rounded-xl border border-success/20">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-semibold text-success">Estado de Pago</span>
                    <span className="text-sm font-medium text-foreground">
                      {formatCurrency(selectedBudget.paidAmount)} / {formatCurrency(selectedBudget.total)}
                    </span>
                  </div>
                  <Progress
                    value={(selectedBudget.paidAmount / selectedBudget.total) * 100}
                    variant="success"
                    className="h-2.5"
                  />
                  <p className="text-xs text-muted-foreground mt-2">
                    Saldo pendiente: {formatCurrency(selectedBudget.total - selectedBudget.paidAmount)}
                  </p>
                </div>
              )}

              {selectedBudget.notes && (
                <div>
                  <h4 className="text-sm font-semibold text-foreground mb-2">Notas</h4>
                  <p className="text-sm text-muted-foreground p-4 bg-muted/30 rounded-xl">
                    {selectedBudget.notes}
                  </p>
                </div>
              )}

              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" className="gap-2 rounded-xl btn-outline-secondary">
                  <Printer className="h-4 w-4" />
                  Imprimir
                </Button>
                <Button variant="outline" className="gap-2 rounded-xl btn-outline-secondary">
                  <Download className="h-4 w-4" />
                  Descargar PDF
                </Button>
                {selectedBudget.status === "proposed" && (
                  <Button
                    className="gap-2 rounded-xl shadow-sm btn-gradient-primary"
                    onClick={() => onBudgetApprove?.(selectedBudget.id)}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    Aprobar Presupuesto
                  </Button>
                )}
              </div>
            </div>
          </ScrollArea>
        )}
      </DialogContent>
    </Dialog>
  )
}
