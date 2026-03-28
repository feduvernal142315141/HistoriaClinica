"use client"

import { useMemo, useState } from "react"
import type { Budget, TreatmentPlan } from "@/lib/clinical-history/types"
import { getPatientRef } from "./budget-domain"

interface UseBudgetViewModelParams {
  budgets: Budget[]
  patientId: string
  onBudgetCreate?: (budget: Partial<Budget>) => void
  onPlanCreate?: (plan: Partial<TreatmentPlan>) => void
}

export function useBudgetViewModel({
  budgets,
  patientId,
  onBudgetCreate,
  onPlanCreate,
}: UseBudgetViewModelParams) {
  const [isCreateBudgetOpen, setIsCreateBudgetOpen] = useState(false)
  const [isCreatePlanOpen, setIsCreatePlanOpen] = useState(false)
  const [selectedBudget, setSelectedBudget] = useState<Budget | null>(null)

  const totalProposed = useMemo(
    () => budgets.filter((budget) => budget.status === "proposed").reduce((sum, budget) => sum + budget.total, 0),
    [budgets]
  )

  const totalApproved = useMemo(
    () => budgets.filter((budget) => budget.status === "approved").reduce((sum, budget) => sum + budget.total, 0),
    [budgets]
  )

  const patientRef = useMemo(() => getPatientRef(patientId), [patientId])

  const handleCreatePlan = () => {
    onPlanCreate?.({ status: "pending" })
    setIsCreatePlanOpen(false)
  }

  const handleCreateBudget = () => {
    onBudgetCreate?.({ status: "proposed" })
    setIsCreateBudgetOpen(false)
  }

  const setBudgetDetailOpen = (isOpen: boolean) => {
    if (!isOpen) {
      setSelectedBudget(null)
    }
  }

  return {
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
  }
}
