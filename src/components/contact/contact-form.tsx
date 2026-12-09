"use client";

import * as React from "react";
import { z } from "zod";
import { ArrowLeft, ArrowRight, CheckCircle2, Loader2, Send } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { clientSegments } from "@/config/segments";

/**
 * Pedido de projeto, em tres passos.
 *
 * Era um formulario unico com onze campos a vista, o que e muito para uma
 * primeira visita. Agora: quem voce e, qual o projeto, quais os detalhes —
 * com revisao antes de enviar.
 *
 * Regras que nao mudam, porque sao a parte seria:
 *
 *  - O schema espelha `/api/contact`. Mudou um, muda o outro.
 *  - `phone` e `country` continuam obrigatorios no passo 01. O briefing nao
 *    os lista, mas a API exige os dois: tira-los daqui faria todo envio
 *    falhar com 400. Melhor pedir do que quebrar.
 *  - O estado de sucesso so aparece depois de a API confirmar a gravacao.
 *    Dizer "recebido" sem ter gravado e a pior falha possivel aqui.
 */

const inquirySchema = z.object({
  name: z.string().min(2, "Please enter your name."),
  email: z.string().email("Please enter a valid email address."),
  company: z.string().optional(),
  phone: z
    .string()
    .min(7, "Please enter a contact number.")
    .regex(/^[\d\s()+-]+$/, "Use digits, spaces and the characters ( ) + - only."),
  country: z.string().min(2, "Please enter your country."),
  referenceUrl: z
    .string()
    .trim()
    .url("Enter a full URL, including https://")
    .optional()
    .or(z.literal("")),
  projectCategory: z.string().min(1, "Please choose a type of solution."),
  service: z.string().optional(),
  businessSegment: z.string().optional(),
  message: z.string().min(10, "Tell us a little more — at least 10 characters."),
  mainChallenge: z.string().optional(),
  budget: z.string().optional(),
  timeline: z.string().optional(),
  additionalInfo: z.string().optional(),
});

type InquiryValues = z.infer<typeof inquirySchema>;
type FieldName = keyof InquiryValues;
type Status = "idle" | "submitting" | "success" | "error";

const DEFAULT_ERROR = "We could not send that just now. Please try again in a moment.";

/** Quais campos pertencem a cada passo — usado para validar por passo. */
const STEPS: { id: string; label: string; title: string; hint: string; fields: FieldName[] }[] = [
  {
    id: "about-you",
    label: "About you",
    title: "Who we would be working with.",
    hint: "So we know who to reply to, and where you are.",
    fields: ["name", "email", "company", "phone", "country", "referenceUrl"],
  },
  {
    id: "your-project",
    label: "Your project",
    title: "What you want to build.",
    hint: "The more concrete the problem, the more direct the answer.",
    fields: ["projectCategory", "service", "businessSegment", "message", "mainChallenge"],
  },
  {
    id: "details",
    label: "Details",
    title: "Budget, timing and anything else.",
    hint: "Rough is fine. These shape the proposal, they do not commit you.",
    fields: ["budget", "timeline", "additionalInfo"],
  },
];

const budgets = [
  "Not sure yet",
  "Under $2,000",
  "$2,000 – $5,000",
  "$5,000 – $15,000",
  "$15,000 – $50,000",
  "Over $50,000",
];

const timelines = [
  "As soon as possible",
  "In the next few weeks",
  "In the next few months",
  "Still researching",
];

const fieldClass =
  "flex h-11 w-full rounded-md border border-input bg-secondary px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

export interface ContactFormProps {
  /** Categorias do catalogo, mais "Other". */
  categoryOptions: string[];
  /** Solucoes, agrupadas pelo nome da categoria. */
  serviceOptions: { category: string; services: string[] }[];
  /** Pre-selecionado ao chegar da pagina de uma solucao (`?category=`). */
  defaultCategory?: string;
  /** Pre-selecionado ao chegar da pagina de uma solucao (`?service=`). */
  defaultService?: string;
}

const EMPTY: InquiryValues = {
  name: "",
  email: "",
  company: "",
  phone: "",
  country: "",
  referenceUrl: "",
  projectCategory: "",
  service: "",
  businessSegment: "",
  message: "",
  mainChallenge: "",
  budget: "",
  timeline: "",
  additionalInfo: "",
};

export function ContactForm({
  categoryOptions,
  serviceOptions,
  defaultCategory,
  defaultService,
}: ContactFormProps) {
  const [values, setValues] = React.useState<InquiryValues>({
    ...EMPTY,
    projectCategory: defaultCategory ?? "",
    service: defaultService ?? "",
  });
  const [step, setStep] = React.useState(0);
  const [reviewing, setReviewing] = React.useState(false);
  const [status, setStatus] = React.useState<Status>("idle");
  const [errors, setErrors] = React.useState<Partial<Record<FieldName, string>>>({});
  const [errorMessage, setErrorMessage] = React.useState(DEFAULT_ERROR);
  const headingRef = React.useRef<HTMLHeadingElement>(null);

  function set(field: FieldName, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
    // Corrigir um campo apaga o erro dele na hora, em vez de esperar o
    // proximo submit para dizer que agora esta certo.
    setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev));
  }

  const visibleServices = React.useMemo(() => {
    if (!values.projectCategory) return serviceOptions.flatMap((group) => group.services);
    const group = serviceOptions.find((item) => item.category === values.projectCategory);
    return group ? group.services : [];
  }, [values.projectCategory, serviceOptions]);

  /** Valida so os campos do passo pedido. */
  function validateStep(index: number): boolean {
    const parsed = inquirySchema.safeParse(values);
    if (parsed.success) return true;

    const fields = STEPS[index].fields;
    const next: Partial<Record<FieldName, string>> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as FieldName;
      if (fields.includes(key) && !next[key]) next[key] = issue.message;
    }
    if (Object.keys(next).length === 0) return true;
    setErrors(next);
    return false;
  }

  function goNext() {
    if (!validateStep(step)) return;
    setErrors({});
    if (step < STEPS.length - 1) {
      setStep(step + 1);
    } else {
      setReviewing(true);
    }
    headingRef.current?.focus();
  }

  function goBack() {
    setErrors({});
    if (reviewing) setReviewing(false);
    else if (step > 0) setStep(step - 1);
    headingRef.current?.focus();
  }

  async function handleSubmit() {
    if (status === "submitting") return;

    const parsed = inquirySchema.safeParse(values);
    if (!parsed.success) {
      // Volta para o primeiro passo que ainda tem erro, em vez de recusar
      // em silencio numa tela de revisao sem campos.
      const failing = parsed.error.issues[0]?.path[0] as FieldName | undefined;
      const stepIndex = STEPS.findIndex((s) => failing && s.fields.includes(failing));
      const next: Partial<Record<FieldName, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as FieldName;
        if (!next[key]) next[key] = issue.message;
      }
      setErrors(next);
      setReviewing(false);
      setStep(stepIndex >= 0 ? stepIndex : 0);
      setStatus("error");
      setErrorMessage("Please check the highlighted fields.");
      return;
    }

    setStatus("submitting");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const body = await response.json().catch(() => null);
      if (!response.ok || !body?.success) {
        throw new Error(typeof body?.error === "string" ? body.error : "");
      }
      setStatus("success");
    } catch (error) {
      setErrorMessage(error instanceof Error && error.message ? error.message : DEFAULT_ERROR);
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="flex flex-col items-start gap-4 rounded-xl border border-accent/40 bg-card p-8"
      >
        <CheckCircle2 className="h-6 w-6 text-accent-ink" aria-hidden />
        <h2 className="text-xl font-medium tracking-tight text-foreground">
          Thank you for contacting Aster.
        </h2>
        <p className="measure text-sm leading-relaxed text-muted-foreground">
          Your project inquiry has been received and recorded. We will review the details and get
          back to you — normally within one business day.
        </p>
        <Button
          variant="outline"
          onClick={() => {
            setValues(EMPTY);
            setStep(0);
            setReviewing(false);
            setStatus("idle");
          }}
        >
          Send another inquiry
        </Button>
      </div>
    );
  }

  const current = STEPS[step];
  const stepNumber = reviewing ? STEPS.length + 1 : step + 1;

  function field(name: FieldName, label: string, node: React.ReactNode, optional = false) {
    return (
      <div className="flex flex-col gap-2">
        <Label htmlFor={name}>
          {label}
          {optional ? (
            <span className="ml-2 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground/70">
              optional
            </span>
          ) : null}
        </Label>
        {node}
        {errors[name] ? (
          <p className="text-sm text-red-400" role="alert">
            {errors[name]}
          </p>
        ) : null}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8">
      {/* Indicador de progresso. E uma lista ordenada de verdade, e o passo
          atual carrega aria-current para o leitor de tela. */}
      <ol className="flex flex-col gap-3 sm:flex-row sm:gap-0">
        {STEPS.map((item, index) => {
          const done = reviewing || index < step;
          const activeStep = !reviewing && index === step;
          return (
            <li
              key={item.id}
              aria-current={activeStep ? "step" : undefined}
              className={cn(
                "flex items-baseline gap-3 border-l-2 pl-3 sm:flex-1 sm:border-l-0 sm:border-t-2 sm:pl-0 sm:pr-6 sm:pt-3",
                activeStep || done ? "border-accent" : "border-border/60",
              )}
            >
              <span
                className={cn(
                  "font-mono text-[11px] tracking-[0.18em]",
                  activeStep || done ? "text-accent-ink" : "text-muted-foreground/70",
                )}
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <span
                className={cn(
                  "text-sm",
                  activeStep ? "text-foreground" : "text-muted-foreground",
                )}
              >
                {item.label}
              </span>
            </li>
          );
        })}
      </ol>

      <div className="flex flex-col gap-2">
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
          Step {stepNumber} of {STEPS.length + 1}
        </span>
        <h2
          ref={headingRef}
          tabIndex={-1}
          className="text-xl font-medium tracking-tight text-foreground focus-visible:outline-none sm:text-2xl"
        >
          {reviewing ? "Check it over before sending." : current.title}
        </h2>
        <p className="measure text-sm leading-relaxed text-muted-foreground">
          {reviewing
            ? "Nothing has been sent yet. Go back to any step to change something."
            : current.hint}
        </p>
      </div>

      {!reviewing && step === 0 ? (
        <div className="flex flex-col gap-5">
          <div className="grid gap-5 sm:grid-cols-2">
            {field("name", "Full name",
              <Input id="name" value={values.name} onChange={(e) => set("name", e.target.value)}
                autoComplete="name" aria-invalid={Boolean(errors.name)} />)}
            {field("email", "Email",
              <Input id="email" type="email" value={values.email} onChange={(e) => set("email", e.target.value)}
                autoComplete="email" aria-invalid={Boolean(errors.email)} />)}
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {field("company", "Company",
              <Input id="company" value={values.company ?? ""} onChange={(e) => set("company", e.target.value)}
                autoComplete="organization" />, true)}
            {field("referenceUrl", "Website",
              <Input id="referenceUrl" inputMode="url" placeholder="https://" value={values.referenceUrl ?? ""}
                onChange={(e) => set("referenceUrl", e.target.value)} aria-invalid={Boolean(errors.referenceUrl)} />, true)}
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {field("phone", "Phone / WhatsApp",
              <Input id="phone" inputMode="tel" value={values.phone} onChange={(e) => set("phone", e.target.value)}
                autoComplete="tel" aria-invalid={Boolean(errors.phone)} />)}
            {field("country", "Country",
              <Input id="country" value={values.country} onChange={(e) => set("country", e.target.value)}
                autoComplete="country-name" aria-invalid={Boolean(errors.country)} />)}
          </div>
        </div>
      ) : null}

      {!reviewing && step === 1 ? (
        <div className="flex flex-col gap-5">
          <div className="grid gap-5 sm:grid-cols-2">
            {field("projectCategory", "Type of solution",
              <select id="projectCategory" className={fieldClass} value={values.projectCategory}
                onChange={(e) => { set("projectCategory", e.target.value); set("service", ""); }}
                aria-invalid={Boolean(errors.projectCategory)}>
                <option value="">Select one</option>
                {categoryOptions.map((option) => <option key={option} value={option}>{option}</option>)}
              </select>)}
            {field("service", "Specific solution",
              <select id="service" className={fieldClass} value={values.service ?? ""}
                onChange={(e) => set("service", e.target.value)}>
                <option value="">Not sure yet</option>
                {visibleServices.map((option) => <option key={option} value={option}>{option}</option>)}
              </select>, true)}
          </div>
          {field("businessSegment", "Business segment",
            <select id="businessSegment" className={fieldClass} value={values.businessSegment ?? ""}
              onChange={(e) => set("businessSegment", e.target.value)}>
              <option value="">Select one</option>
              {clientSegments.map((segment) => (
                <option key={segment.id} value={segment.name}>{segment.name}</option>
              ))}
              <option value="Other">Other</option>
            </select>, true)}
          {field("message", "Project description",
            <Textarea id="message" rows={5} value={values.message} onChange={(e) => set("message", e.target.value)}
              aria-invalid={Boolean(errors.message)}
              placeholder="What you want to build, and who it is for." />)}
          {field("mainChallenge", "Main challenge",
            <Textarea id="mainChallenge" rows={3} value={values.mainChallenge ?? ""}
              onChange={(e) => set("mainChallenge", e.target.value)}
              placeholder="The thing that is actually breaking today." />, true)}
        </div>
      ) : null}

      {!reviewing && step === 2 ? (
        <div className="flex flex-col gap-5">
          <div className="grid gap-5 sm:grid-cols-2">
            {field("budget", "Estimated budget",
              <select id="budget" className={fieldClass} value={values.budget ?? ""}
                onChange={(e) => set("budget", e.target.value)}>
                <option value="">Prefer not to say</option>
                {budgets.map((option) => <option key={option} value={option}>{option}</option>)}
              </select>, true)}
            {field("timeline", "Desired timeline",
              <select id="timeline" className={fieldClass} value={values.timeline ?? ""}
                onChange={(e) => set("timeline", e.target.value)}>
                <option value="">Not decided</option>
                {timelines.map((option) => <option key={option} value={option}>{option}</option>)}
              </select>, true)}
          </div>
          {field("additionalInfo", "Additional information",
            <Textarea id="additionalInfo" rows={4} value={values.additionalInfo ?? ""}
              onChange={(e) => set("additionalInfo", e.target.value)}
              placeholder="Anything else that would help us scope it." />, true)}
        </div>
      ) : null}

      {reviewing ? (
        <dl className="flex flex-col divide-y divide-border/60 border-y border-border/60">
          {STEPS.flatMap((s) => s.fields).map((name) => {
            const value = values[name];
            if (!value) return null;
            const label =
              name === "referenceUrl"
                ? "Website"
                : name.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase());
            return (
              <div key={name} className="grid gap-1 py-3 sm:grid-cols-[minmax(0,0.34fr)_minmax(0,1fr)] sm:gap-6">
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                  {label}
                </dt>
                <dd className="whitespace-pre-wrap text-sm leading-relaxed text-foreground">
                  {value}
                </dd>
              </div>
            );
          })}
        </dl>
      ) : null}

      {status === "error" ? (
        <p className="text-sm text-red-400" role="alert">
          {errorMessage}
        </p>
      ) : null}

      <div className="flex flex-wrap items-center gap-3">
        {step > 0 || reviewing ? (
          <Button type="button" variant="outline" onClick={goBack} disabled={status === "submitting"}>
            <ArrowLeft className="h-4 w-4" aria-hidden />
            Back
          </Button>
        ) : null}

        {reviewing ? (
          <Button type="button" onClick={handleSubmit} disabled={status === "submitting"}>
            {status === "submitting" ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
            ) : (
              <Send className="h-4 w-4" aria-hidden />
            )}
            {status === "submitting" ? "Sending…" : "Send inquiry"}
          </Button>
        ) : (
          <Button type="button" onClick={goNext}>
            {step === STEPS.length - 1 ? "Review" : "Continue"}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Button>
        )}
      </div>
    </div>
  );
}
