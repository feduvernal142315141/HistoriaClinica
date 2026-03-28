"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  Badge,
  Button,
  Input,
  Label,
  Textarea,
  Separator,
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui";
import type { MedicalHistory, PatientClinical } from "@/lib/clinical-history/types";
import {
  User,
  Phone,
  Mail,
  Heart,
  Pill,
  AlertTriangle,
  Stethoscope,
  Activity,
  Calendar,
  CheckCircle,
  Edit,
  Save,
  Shield,
  ClipboardList,
  MessageSquare,
  ChevronRight,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils/utils";

interface MedicalHistorySectionProps {
  history: MedicalHistory | null;
  patient: PatientClinical | null;
}

export function MedicalHistorySection({ history, patient }: MedicalHistorySectionProps) {
  const [isEditing, setIsEditing] = useState(false);

  if (!history || !patient) {
    return <MedicalHistorySkeleton />;
  }

  const handleSave = async () => {
    toast.success("Historia clínica actualizada correctamente");
    setIsEditing(false);
  };

  const hasCriticalAlerts = history.allergies.length > 0 || history.systemicDiseases.length > 0;

  const formatDate = (date: string) =>
    new Date(date).toLocaleDateString("es-MX", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-level-1">Historia Clínica General</h2>
          <p className="text-level-3 mt-1">Anamnesis y antecedentes del paciente</p>
        </div>

        <div className="flex items-center gap-2">
          {history.isValidated && (
            <Badge
              variant="outline"
              className="gap-1.5 rounded-full border-emerald-200 bg-emerald-50 px-3 py-1 text-emerald-700"
            >
              <CheckCircle className="h-3.5 w-3.5" />
              Validada
            </Badge>
          )}
          <Button
            variant={isEditing ? "default" : "outline"}
            size="sm"
            onClick={() => (isEditing ? handleSave() : setIsEditing(true))}
            className={cn(
              "rounded-full px-4",
              isEditing ? "btn-gradient-primary" : "btn-outline-secondary"
            )}
          >
            {isEditing ? (
              <>
                <Save className="h-4 w-4 mr-2" />
                Guardar
              </>
            ) : (
              <>
                <Edit className="h-4 w-4 mr-2" />
                Editar
              </>
            )}
          </Button>
        </div>
      </div>

      {hasCriticalAlerts && (
        <Card className="card-premium border-rose-200 bg-gradient-to-r from-rose-50 to-amber-50">
          <CardContent className="p-4 sm:p-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <div className="rounded-xl bg-rose-100 p-2">
                  <AlertTriangle className="h-5 w-5 text-rose-600" />
                </div>
                <div>
                  <p className="text-level-2 text-rose-900">Alertas clínicas críticas</p>
                  <p className="text-sm text-rose-700 mt-1">
                    Revisá alergias y enfermedades sistémicas antes de iniciar el plan de tratamiento.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {history.allergies.length > 0 && (
                  <Badge className="badge-premium-danger">Alergias: {history.allergies.length}</Badge>
                )}
                {history.systemicDiseases.length > 0 && (
                  <Badge className="badge-premium-warning">
                    Enfermedades: {history.systemicDiseases.length}
                  </Badge>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {!history.isValidated && (
        <Card className="card-premium border-amber-200 bg-amber-50">
          <CardContent className="p-4 sm:p-5">
            <div className="flex items-start gap-3">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
              <div>
                <p className="text-level-2 text-amber-900">Historia clínica pendiente de validación</p>
                <p className="mt-1 text-sm text-amber-700">
                  Esta historia clínica debe ser validada antes de iniciar tratamientos invasivos.
                </p>
                <Button
                  size="sm"
                  variant="outline"
                  className="btn-outline-secondary mt-3 border-amber-400 text-amber-800"
                >
                  Validar Historia Clínica
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <div className="space-y-5">
          <Card className="card-premium">
            <CardHeader className="pb-3">
              <CardTitle className="text-level-2 flex items-center gap-2">
                <User className="h-4 w-4 text-primary" />
                Datos Personales
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <InfoRow label="Nombre Completo" value={patient.name} />
              <InfoRow label="Edad" value={`${patient.age} años`} />
              <InfoRow
                label="Sexo"
                value={
                  patient.gender === "M"
                    ? "Masculino"
                    : patient.gender === "F"
                    ? "Femenino"
                    : "Otro"
                }
              />
              <InfoRow label="Tipo de Sangre" value={patient.bloodType || "No registrado"} />
              <Separator />
              <InfoRow icon={Phone} label="Teléfono" value={patient.phone} />
              <InfoRow icon={Mail} label="Email" value={patient.email} />
            </CardContent>
          </Card>

          <Card className="card-premium">
            <CardHeader className="pb-3">
              <CardTitle className="text-level-2 flex items-center gap-2">
                <Phone className="h-4 w-4 text-red-500" />
                Contacto de Emergencia
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {patient.emergencyContact ? (
                <>
                  <InfoRow label="Nombre" value={patient.emergencyContact.name} />
                  <InfoRow label="Teléfono" value={patient.emergencyContact.phone} />
                  <InfoRow label="Parentesco" value={patient.emergencyContact.relationship} />
                </>
              ) : (
                <p className="text-sm text-muted-foreground">No registrado</p>
              )}
            </CardContent>
          </Card>

          <Card className="card-premium">
            <CardHeader className="pb-3">
              <CardTitle className="text-level-2 flex items-center gap-2">
                <Shield className="h-4 w-4 text-sky-500" />
                Seguro / Plan
              </CardTitle>
            </CardHeader>
            <CardContent>
              {patient.insurancePlan ? (
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-sky-100 flex items-center justify-center">
                    <Shield className="h-5 w-5 text-sky-600" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{patient.insurancePlan}</p>
                    <p className="text-sm text-muted-foreground">Plan activo</p>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">Sin seguro registrado</p>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-5">
          <Card className="card-premium">
            <CardHeader className="pb-3">
              <CardTitle className="text-level-2 flex items-center gap-2">
                <Heart className="h-4 w-4 text-red-500" />
                Antecedentes Médicos
              </CardTitle>
              <CardDescription>
                Información médica relevante para el tratamiento dental
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Accordion type="multiple" defaultValue={["diseases", "allergies"]} className="w-full space-y-2">
                <AccordionItem value="diseases" className="rounded-xl border border-border px-4 transition-all duration-300 hover:border-primary/30 hover:bg-muted/30">
                  <AccordionTrigger className="py-3 hover:no-underline [&>svg]:text-primary">
                    <div className="flex items-center gap-2 text-sm font-semibold">
                      <Activity className="h-4 w-4 text-amber-500" />
                      <span>Enfermedades Sistémicas</span>
                      <Badge variant="secondary" className="ml-2 rounded-full px-2.5 py-0.5">
                        {history.systemicDiseases.length}
                      </Badge>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    {isEditing ? (
                      <Textarea
                        defaultValue={history.systemicDiseases.join("\n")}
                        placeholder="Una enfermedad por línea..."
                        className="min-h-[100px]"
                      />
                    ) : history.systemicDiseases.length > 0 ? (
                      <div className="flex flex-wrap gap-2">
                        {history.systemicDiseases.map((disease, i) => (
                          <Badge
                            key={i}
                            variant="outline"
                            className="cursor-help rounded-full border-amber-200 bg-amber-50 px-3 py-1 text-amber-700"
                          >
                            {disease}
                          </Badge>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm text-muted-foreground">Sin enfermedades registradas</p>
                    )}
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="medications" className="rounded-xl border border-border px-4 transition-all duration-300 hover:border-primary/30 hover:bg-muted/30">
                  <AccordionTrigger className="py-3 hover:no-underline [&>svg]:text-primary">
                    <div className="flex items-center gap-2 text-sm font-semibold">
                      <Pill className="h-4 w-4 text-sky-500" />
                      <span>Medicamentos Actuales</span>
                      <Badge variant="secondary" className="ml-2 rounded-full px-2.5 py-0.5">
                        {history.currentMedications.length}
                      </Badge>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    {isEditing ? (
                      <Textarea
                        defaultValue={history.currentMedications.join("\n")}
                        placeholder="Un medicamento por línea..."
                        className="min-h-[100px]"
                      />
                    ) : history.currentMedications.length > 0 ? (
                      <div className="flex flex-wrap gap-2">
                        {history.currentMedications.map((med, i) => (
                          <Badge
                            key={i}
                            variant="outline"
                            className="cursor-help rounded-full border-sky-200 bg-sky-50 px-3 py-1 text-sky-700"
                          >
                            {med}
                          </Badge>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm text-muted-foreground">Sin medicamentos registrados</p>
                    )}
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="allergies" className="rounded-xl border border-border px-4 transition-all duration-300 hover:border-primary/30 hover:bg-muted/30">
                  <AccordionTrigger className="py-3 hover:no-underline [&>svg]:text-primary">
                    <div className="flex items-center gap-2 text-sm font-semibold">
                      <AlertTriangle className="h-4 w-4 text-red-500" />
                      <span>Alergias</span>
                      <Badge variant="secondary" className="ml-2 rounded-full bg-red-100 px-2.5 py-0.5 text-red-700">
                        {history.allergies.length}
                      </Badge>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    {isEditing ? (
                      <Textarea
                        defaultValue={history.allergies.join("\n")}
                        placeholder="Una alergia por línea..."
                        className="min-h-[100px]"
                      />
                    ) : history.allergies.length > 0 ? (
                      <div className="flex flex-wrap gap-2">
                        {history.allergies.map((allergy, i) => (
                          <Badge key={i} variant="destructive" className="cursor-help rounded-full px-3 py-1">
                            {allergy}
                          </Badge>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm text-muted-foreground">Sin alergias registradas</p>
                    )}
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="surgeries" className="rounded-xl border border-border px-4 transition-all duration-300 hover:border-primary/30 hover:bg-muted/30">
                  <AccordionTrigger className="py-3 hover:no-underline [&>svg]:text-primary">
                    <div className="flex items-center gap-2 text-sm font-semibold">
                      <Stethoscope className="h-4 w-4 text-emerald-500" />
                      <span>Cirugías Previas</span>
                      <Badge variant="secondary" className="ml-2 rounded-full px-2.5 py-0.5">
                        {history.previousSurgeries.length}
                      </Badge>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    {isEditing ? (
                      <Textarea
                        defaultValue={history.previousSurgeries.join("\n")}
                        placeholder="Una cirugía por línea..."
                        className="min-h-[100px]"
                      />
                    ) : history.previousSurgeries.length > 0 ? (
                      <ul className="space-y-2">
                        {history.previousSurgeries.map((surgery, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm">
                            <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                            {surgery}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-sm text-muted-foreground">Sin cirugías registradas</p>
                    )}
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </CardContent>
          </Card>

          <Card className="card-premium">
            <CardHeader className="pb-3">
              <CardTitle className="text-level-2 flex items-center gap-2">
                <Stethoscope className="h-4 w-4 text-primary" />
                Antecedentes Odontológicos
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-xl border border-border bg-muted/30 p-4 transition-colors hover:bg-muted/50">
                <div className="flex items-start gap-3">
                  <MessageSquare className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <div>
                    <p className="text-level-3">Motivo de Consulta</p>
                    {isEditing ? (
                      <Textarea
                        defaultValue={history.chiefComplaint}
                        className="mt-2"
                        placeholder="Describa el motivo principal de consulta..."
                      />
                    ) : (
                      <p className="mt-1 text-foreground">{history.chiefComplaint}</p>
                    )}
                  </div>
                </div>
              </div>

              <div>
                <Label className="text-level-3">Hábitos</Label>
                {isEditing ? (
                  <Input
                    defaultValue={history.habits.join(", ")}
                    className="mt-2"
                    placeholder="Bruxismo, tabaquismo, etc."
                  />
                ) : (
                  <div className="flex flex-wrap gap-2 mt-2">
                    {history.habits.length > 0 ? (
                      history.habits.map((habit, i) => (
                        <Badge key={i} variant="outline">
                          {habit}
                        </Badge>
                      ))
                    ) : (
                      <p className="text-sm text-muted-foreground">Sin hábitos registrados</p>
                    )}
                  </div>
                )}
              </div>

              {history.currentPain && (
                <div className="rounded-xl border border-red-200 bg-red-50 p-4 animate-slide-up">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="h-5 w-5 shrink-0 text-red-500" />
                    <div className="flex-1">
                      <p className="text-level-3 text-red-800">Dolor Actual</p>
                      <div className="mt-2 grid grid-cols-1 gap-4 sm:grid-cols-3">
                        <div>
                          <p className="text-xs text-red-600">Ubicación</p>
                          <p className="font-medium text-red-800">{history.currentPain.location}</p>
                        </div>
                        <div>
                          <p className="text-xs text-red-600">Intensidad</p>
                          <div className="flex items-center gap-2">
                            <div className="flex-1 h-2 bg-red-200 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-red-500"
                                style={{ width: `${history.currentPain.intensity * 10}%` }}
                              />
                            </div>
                            <span className="font-medium text-red-800">{history.currentPain.intensity}/10</span>
                          </div>
                        </div>
                        <div>
                          <p className="text-xs text-red-600">Tipo</p>
                          <p className="font-medium text-red-800">{history.currentPain.type}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <InfoRow
                icon={Calendar}
                label="Última Atención Dental"
                value={history.lastDentalVisit ? formatDate(history.lastDentalVisit) : "No registrada"}
              />
            </CardContent>
          </Card>

          <Card className="card-premium">
            <CardContent className="p-4 sm:p-5">
              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <ClipboardList className="h-4 w-4" />
                  <span>Creada: {formatDate(history.createdAt)}</span>
                </div>
                <Separator orientation="vertical" className="h-4" />
                <div className="flex items-center gap-2">
                  <Edit className="h-4 w-4" />
                  <span>Última actualización: {formatDate(history.updatedAt)}</span>
                </div>
                {history.isValidated && history.validatedBy && (
                  <>
                    <Separator orientation="vertical" className="h-4" />
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-emerald-500" />
                      <span>Validada por: {history.validatedBy}</span>
                    </div>
                  </>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

interface InfoRowProps {
  icon?: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
}

function InfoRow({ icon: Icon, label, value }: InfoRowProps) {
  return (
    <div className="group rounded-lg px-2 py-1.5 transition-colors duration-200 hover:bg-muted/40">
      <div className="flex items-start gap-2">
        {Icon && <Icon className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />}
        <div className="grid min-w-0 flex-1 grid-cols-[auto,1fr] items-start gap-x-1.5">
          <p className="text-level-3">{label}:</p>
          <p className="text-sm font-medium text-foreground break-words">{value}</p>
        </div>
      </div>
    </div>
  );
}

function MedicalHistorySkeleton() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <div className="h-8 w-64 bg-muted animate-pulse rounded" />
        <div className="h-4 w-48 bg-muted animate-pulse rounded" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="space-y-4">
          <div className="h-48 bg-muted animate-pulse rounded-xl" />
          <div className="h-32 bg-muted animate-pulse rounded-xl" />
        </div>
        <div className="lg:col-span-2 space-y-4">
          <div className="h-64 bg-muted animate-pulse rounded-xl" />
          <div className="h-48 bg-muted animate-pulse rounded-xl" />
        </div>
      </div>
    </div>
  );
}
