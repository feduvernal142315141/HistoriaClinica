"use client"

import {
  Badge,
  Button,
  Card,
  CardContent,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  Input,
  Label,
  ScrollArea,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Tabs,
  TabsList,
  TabsTrigger,
  Textarea,
  DialogTrigger,
} from "@/components/ui"
import { CheckCircle2, Clock, Eye, GripVertical, Plus, Receipt, Send, Target, Trash2 } from "lucide-react"
import type { Budget, DentalTreatment, TreatmentPlan } from "@/lib/clinical-history/types"
import { BudgetDetailDialog } from "./budget/budget-detail-dialog"
import { BudgetsTabContent } from "./budget/budgets-tab-content"
import { formatCurrency } from "./budget/budget-domain"
import { PlansTabContent } from "./budget/plans-tab-content"
import { useBudgetViewModel } from "./budget/use-budget-view-model"

interface BudgetSectionProps {
  budgets: Budget[]
  treatmentPlans: TreatmentPlan[]
  treatments: DentalTreatment[]
  patientId: string
  onBudgetCreate?: (budget: Partial<Budget>) => void
  onBudgetApprove?: (budgetId: string) => void
  onPlanCreate?: (plan: Partial<TreatmentPlan>) => void
}

export function BudgetSection({
  budgets,
  treatmentPlans,
  treatments,
  patientId,
  onBudgetCreate,
  onBudgetApprove,
  onPlanCreate,
}: BudgetSectionProps) {
  const {
    isCreateBudgetOpen,
    setIsCreateBudgetOpen,
    isCreatePlanOpen,
    setIsCreatePlanOpen,
    selectedBudget,
    setSelectedBudget,
    totalProposed,
    totalApproved,
    patientRef,
    handleCreatePlan,
    handleCreateBudget,
    setBudgetDetailOpen,
  } = useBudgetViewModel({
    budgets,
    patientId,
    onBudgetCreate,
    onPlanCreate,
  })

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-level-1">Presupuestos</h2>
          <p className="text-level-3">
            Gestiona planes de tratamiento y presupuestos
          </p>
        </div>

        <div className="flex gap-2">
          <Dialog open={isCreatePlanOpen} onOpenChange={setIsCreatePlanOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm" className="gap-1.5">
                <Plus className="h-4 w-4" />
                Nuevo Plan
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl rounded-2xl">
              <DialogHeader>
                <DialogTitle>Crear Plan de Tratamiento</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label>Nombre del Plan</Label>
                  <Input placeholder="Ej: Rehabilitacion Sector Posterior" />
                </div>

                <div className="space-y-2">
                  <Label>Descripcion</Label>
                  <Textarea placeholder="Descripcion del plan de tratamiento..." rows={3} />
                </div>

                <div className="space-y-2">
                  <Label>Tratamientos Incluidos</Label>
                  <div className="border border-border rounded-lg divide-y divide-border overflow-hidden">
                    {treatments.slice(0, 4).map((treatment, index) => (
                      <div key={treatment.id} className="flex items-center gap-3 p-3 hover:bg-muted/50 transition-colors">
                        <GripVertical className="h-4 w-4 text-muted-foreground cursor-grab" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">{treatment.procedure}</p>
                          <p className="text-xs text-muted-foreground">
                            Pieza {treatment.toothNumbers.join(", ")}
                          </p>
                        </div>
                        <Badge variant="secondary" className="text-xs">
                          {index + 1}
                        </Badge>
                        <span className="text-sm font-medium">{formatCurrency(treatment.cost)}</span>
                      </div>
                    ))}
                  </div>
                  <Button variant="outline" size="sm" className="w-full gap-1.5 mt-2">
                    <Plus className="h-4 w-4" />
                    Agregar Tratamiento
                  </Button>
                </div>

                <div className="flex justify-end gap-2 pt-4">
                  <Button variant="outline" className="btn-outline-secondary" onClick={() => setIsCreatePlanOpen(false)}>
                    Cancelar
                  </Button>
                  <Button className="btn-gradient-primary" onClick={handleCreatePlan}>
                    Crear Plan
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          <Dialog open={isCreateBudgetOpen} onOpenChange={setIsCreateBudgetOpen}>
            <DialogTrigger asChild>
              <Button size="sm" className="gap-1.5 btn-gradient-primary">
                <Plus className="h-4 w-4" />
                Nuevo Presupuesto
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-3xl max-h-[90vh] rounded-2xl">
              <DialogHeader>
                <DialogTitle>Crear Presupuesto</DialogTitle>
              </DialogHeader>
              <ScrollArea className="max-h-[70vh]">
                <div className="space-y-4 py-4 pr-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Plan de Tratamiento</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Seleccionar plan" />
                        </SelectTrigger>
                        <SelectContent>
                          {treatmentPlans.map((plan) => (
                            <SelectItem key={plan.id} value={plan.id}>
                              {plan.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Valido hasta</Label>
                      <Input type="date" />
                    </div>
                  </div>

                  <div className="border-t border-border" />

                  <div className="space-y-2">
                    <Label>Tratamientos Incluidos</Label>
                    <div className="border border-border rounded-lg overflow-hidden">
                      <div className="grid grid-cols-12 gap-2 p-2.5 bg-muted text-xs font-medium text-muted-foreground">
                        <div className="col-span-5">Tratamiento</div>
                        <div className="col-span-2">Pieza</div>
                        <div className="col-span-2 text-right">Precio</div>
                        <div className="col-span-2 text-right">Desc.</div>
                        <div className="col-span-1"></div>
                      </div>
                      <div className="divide-y divide-border">
                        {treatments.slice(0, 4).map((treatment) => (
                          <div key={treatment.id} className="grid grid-cols-12 gap-2 p-2.5 items-center hover:bg-muted/50 transition-colors">
                            <div className="col-span-5">
                              <p className="text-sm font-medium">{treatment.procedure}</p>
                              <p className="text-xs text-muted-foreground">{treatment.specialty}</p>
                            </div>
                            <div className="col-span-2 text-sm font-mono">
                              {treatment.toothNumbers.join(", ")}
                            </div>
                            <div className="col-span-2 text-right text-sm font-medium">
                              {formatCurrency(treatment.cost)}
                            </div>
                            <div className="col-span-2">
                              <Input type="number" placeholder="0%" className="h-8 text-right text-sm" />
                            </div>
                            <div className="col-span-1 text-right">
                              <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-destructive">
                                <Trash2 className="h-3.5 w-3.5" />
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <Button variant="outline" size="sm" className="gap-2 rounded-xl btn-outline-secondary">
                      <Plus className="h-4 w-4" />
                      Agregar Tratamiento
                    </Button>
                  </div>

                  <div className="h-px bg-border" />

                  <div className="space-y-3 p-5 bg-muted/30 rounded-xl">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span className="font-medium text-foreground">{formatCurrency(15500)}</span>
                    </div>
                    <div className="flex justify-between text-sm items-center">
                      <span className="text-muted-foreground">Descuento General</span>
                      <div className="flex items-center gap-2">
                        <Input type="number" placeholder="0%" className="h-7 w-20 text-right text-sm rounded-lg" />
                        <span className="text-destructive font-medium">-{formatCurrency(1550)}</span>
                      </div>
                    </div>
                    <div className="h-px bg-border" />
                    <div className="flex justify-between text-xl font-bold">
                      <span className="text-foreground">Total</span>
                      <span className="text-primary">{formatCurrency(13950)}</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Notas</Label>
                    <Textarea placeholder="Notas adicionales para el presupuesto..." rows={2} className="rounded-xl" />
                  </div>

                  <div className="flex justify-end gap-2 pt-4">
                    <Button variant="outline" onClick={() => setIsCreateBudgetOpen(false)} className="rounded-xl btn-outline-secondary">
                      Cancelar
                    </Button>
                    <Button variant="outline" className="gap-2 rounded-xl btn-outline-secondary">
                      <Eye className="h-4 w-4" />
                      Vista Previa
                    </Button>
                    <Button onClick={handleCreateBudget} className="gap-2 rounded-xl shadow-sm btn-gradient-primary">
                      <Send className="h-4 w-4" />
                      Crear y Enviar
                    </Button>
                  </div>
                </div>
              </ScrollArea>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="card-premium group">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">Presupuestos</p>
                <p className="text-3xl font-bold text-foreground tracking-tight">{budgets.length}</p>
                <p className="text-xs text-muted-foreground">Total creados</p>
              </div>
              <div className="p-3 rounded-xl bg-primary/10 group-hover:scale-105 transition-transform">
                <Receipt className="h-5 w-5 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="card-premium group">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">Propuesto</p>
                <p className="text-3xl font-bold text-foreground tracking-tight">{formatCurrency(totalProposed)}</p>
                <p className="text-xs text-muted-foreground">Pendientes de aprobar</p>
              </div>
              <div className="p-3 rounded-xl bg-info/10 group-hover:scale-105 transition-transform">
                <Clock className="h-5 w-5 text-info" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="card-premium group">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">Aprobado</p>
                <p className="text-3xl font-bold text-success tracking-tight">{formatCurrency(totalApproved)}</p>
                <p className="text-xs text-muted-foreground">Total aprobado</p>
              </div>
              <div className="p-3 rounded-xl bg-success/10 group-hover:scale-105 transition-transform">
                <CheckCircle2 className="h-5 w-5 text-success" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="card-premium group">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">Planes</p>
                <p className="text-3xl font-bold text-foreground tracking-tight">{treatmentPlans.length}</p>
                <p className="text-xs text-muted-foreground">Planes activos</p>
              </div>
              <div className="p-3 rounded-xl bg-warning/10 group-hover:scale-105 transition-transform">
                <Target className="h-5 w-5 text-warning" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="budgets" className="w-full">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <TabsList className="rounded-xl p-1 bg-muted/50 border border-border/70">
            <TabsTrigger value="budgets" className="rounded-lg data-[state=active]:bg-card data-[state=active]:shadow-sm">
              Presupuestos
            </TabsTrigger>
            <TabsTrigger value="plans" className="rounded-lg data-[state=active]:bg-card data-[state=active]:shadow-sm">
              Planes de Tratamiento
            </TabsTrigger>
          </TabsList>
          <Badge variant="outline" className="w-fit font-mono text-xs rounded-lg">
            Paciente #{patientRef}
          </Badge>
        </div>

        <BudgetsTabContent
          budgets={budgets}
          onOpenCreateBudget={() => setIsCreateBudgetOpen(true)}
          onSelectBudget={setSelectedBudget}
        />

        <PlansTabContent
          treatmentPlans={treatmentPlans}
          treatments={treatments}
          onOpenCreatePlan={() => setIsCreatePlanOpen(true)}
        />
      </Tabs>

      <BudgetDetailDialog
        selectedBudget={selectedBudget}
        onOpenChange={setBudgetDetailOpen}
        onBudgetApprove={onBudgetApprove}
      />
    </div>
  )
}
