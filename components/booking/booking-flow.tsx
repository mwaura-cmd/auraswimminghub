"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { PROGRAM_DETAILS, PROGRAMS } from "@/lib/constants";
import { BILLING_CYCLE_LABEL, computeAmountKes, formatKes } from "@/lib/pricing";
import { createBooking } from "@/lib/realtimedb";
import { BookingInput } from "@/lib/types";

const PROGRAM_OPTIONS = [
  "Toddlers & Kids",
  "Teens",
  "Adults",
  "Competitive Training",
  "Water Treading Skills",
] as const;

const LEARNER_GROUP_OPTIONS = ["Toddlers", "Kids", "Teens", "Adults"] as const;

const BILLING_CYCLE_OPTIONS = ["daily", "weekly", "monthly"] as const;

const CONTACT_FIELDS = [
  { name: "fullName", label: "Your full name", type: "text", autoComplete: "name", error: "Enter your full name." },
  { name: "email", label: "Email", type: "email", autoComplete: "email", error: "Enter a valid email address." },
  { name: "phone", label: "Phone", type: "tel", autoComplete: "tel", error: "Enter your phone number." },
  { name: "learnerName", label: "Learner name", type: "text", autoComplete: "off", error: "Enter the learner name." },
] as const;

const bookingSchema = z.object({
  program: z.enum(PROGRAM_OPTIONS),
  learnerGroup: z.enum(LEARNER_GROUP_OPTIONS),
  billingCycle: z.enum(BILLING_CYCLE_OPTIONS),
  date: z.string().min(1),
  time: z.string().min(1),
  fullName: z.string().min(3),
  email: z.string().email(),
  phone: z.string().min(7),
  learnerName: z.string().min(2),
  notes: z.string().optional(),
});

type BookingFormValues = z.infer<typeof bookingSchema>;

const initialValues: BookingFormValues = {
  program: "Toddlers & Kids",
  learnerGroup: "Kids",
  billingCycle: "daily",
  date: "",
  time: "",
  fullName: "",
  email: "",
  phone: "",
  learnerName: "",
  notes: "",
};

export function BookingFlow() {
  const searchParams = useSearchParams();
  const selectedGroup = LEARNER_GROUP_OPTIONS.find((group) => group === searchParams.get("group"));
  const selectedProgram = PROGRAMS.find((program) => program === searchParams.get("program"));
  const program = selectedProgram ?? (selectedGroup === "Adults" || selectedGroup === "Teens" ? selectedGroup : initialValues.program);
  const [step, setStep] = useState(1);
  const [status, setStatus] = useState<"idle" | "submitting" | "confirmed">("idle");
  const [confirmationRef, setConfirmationRef] = useState("");
  const [paymentError, setPaymentError] = useState("");
  const [verifyWarning, setVerifyWarning] = useState("");

  useEffect(() => {
    const reference = searchParams.get("reference") ?? searchParams.get("trxref");
    const success = searchParams.get("success");
    const bookingId = searchParams.get("booking");

    if (!reference || success !== "1") {
      return;
    }

    const verify = async () => {
      try {
        const verifyResponse = await fetch("/api/paystack/verify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ reference, bookingId }),
        });

        const payload = (await verifyResponse.json()) as {
          data?: { status?: string; reference?: string };
          bookingUpdated?: boolean;
        };

        if (payload.data?.status === "success") {
          setConfirmationRef(bookingId || payload.data.reference || reference);
          setStatus("confirmed");
          setStep(4);

          setVerifyWarning(payload.bookingUpdated ? "" : "Your payment went through. Please contact Aura to confirm your lesson.");
        }
      } catch {
        // keep the form available for retry
      }
    };

    void verify();
  }, [searchParams]);

  const {
    register,
    handleSubmit,
    watch,
    trigger,
    formState: { errors },
  } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      ...initialValues,
      program,
      learnerGroup: selectedGroup ?? PROGRAM_DETAILS[program].learnerGroup ?? initialValues.learnerGroup,
    },
  });

  const form = watch();

  const payableAmountKes = useMemo(
    () => computeAmountKes(form.learnerGroup, form.billingCycle),
    [form.billingCycle, form.learnerGroup],
  );

  const summary = useMemo(
    () => `${form.program} (${form.learnerGroup}) - ${BILLING_CYCLE_LABEL[form.billingCycle]} plan on ${form.date || "-"} at ${form.time || "-"}`,
    [form.billingCycle, form.date, form.learnerGroup, form.program, form.time],
  );

  const submitBooking = handleSubmit(async (values) => {
    try {
      setStatus("submitting");
      setPaymentError("");

      const amountKes = computeAmountKes(values.learnerGroup, values.billingCycle);
      const bookingPayload: BookingInput = {
        ...values,
        amountKes,
      };

      const bookingId = await createBooking(bookingPayload);

      const paymentResponse = await fetch("/api/paystack/initialize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: amountKes,
          email: values.email,
          bookingId,
          name: values.fullName,
          program: values.program,
          learnerGroup: values.learnerGroup,
          billingCycle: values.billingCycle,
        }),
      });

      const paymentPayload = (await paymentResponse.json()) as {
        authorization_url?: string;
        error?: string;
      };

      if (!paymentResponse.ok || !paymentPayload.authorization_url) {
        throw new Error(paymentPayload.error ?? "Unable to initialize payment.");
      }

      window.location.href = paymentPayload.authorization_url;
    } catch (error) {
      setStatus("idle");
      setPaymentError(error instanceof Error ? error.message : "Unable to complete booking. Please retry.");
    }
  });

  async function goToDetails() {
    if (await trigger(["date", "time"], { shouldFocus: true })) {
      setStep(3);
    }
  }

  return (
    <div className="booking-panel">
      <ol className="booking-steps" aria-label="Booking steps">
        {["Program", "Schedule", "Details", "Confirm"].map((label, index) => (
          <li key={label}>
            <button
              type="button"
              aria-current={index + 1 === step ? "step" : undefined}
              disabled={status === "confirmed" || index + 1 > step}
              onClick={() => setStep(index + 1)}
            >
              {label}
            </button>
          </li>
        ))}
      </ol>

      <form onSubmit={submitBooking} className="booking-form" noValidate>
        {step === 1 && (
          <>
            <h2>Choose a program</h2>
            <label htmlFor="booking-program">
              Program
              <select id="booking-program" {...register("program")}>
                {PROGRAMS.map((program) => <option key={program} value={program}>{program}</option>)}
              </select>
            </label>
            <div className="booking-fields">
              <label htmlFor="booking-group">
                Learner group
                <select id="booking-group" {...register("learnerGroup")}>
                  {LEARNER_GROUP_OPTIONS.map((group) => <option key={group} value={group}>{group}</option>)}
                </select>
              </label>
              <label htmlFor="booking-plan">
                Plan
                <select id="booking-plan" {...register("billingCycle")}>
                  {BILLING_CYCLE_OPTIONS.map((cycle) => <option key={cycle} value={cycle}>{BILLING_CYCLE_LABEL[cycle]}</option>)}
                </select>
              </label>
            </div>
            <div className="booking-summary">
              <p>{BILLING_CYCLE_LABEL[form.billingCycle]} plan</p>
              <strong>{formatKes(payableAmountKes)}</strong>
            </div>
            <button type="button" className="public-button public-button-dark" onClick={() => setStep(2)}>Continue</button>
          </>
        )}

        {step === 2 && (
          <>
            <h2>Choose a preferred time</h2>
            <p>All lesson times are local to Embu.</p>
            <div className="booking-fields">
              {(["date", "time"] as const).map((field) => (
                <div key={field}>
                  <label htmlFor={`booking-${field}`}>
                    {field === "date" ? "Preferred date" : "Preferred time"}
                    <input
                      type={field}
                      id={`booking-${field}`}
                      aria-invalid={!!errors[field]}
                      aria-describedby={errors[field] ? `booking-${field}-error` : undefined}
                      {...register(field)}
                    />
                  </label>
                  {errors[field] && <p className="booking-error" id={`booking-${field}-error`} role="alert">Choose a {field}.</p>}
                </div>
              ))}
            </div>
            <button type="button" className="public-button public-button-dark" onClick={() => void goToDetails()}>Continue</button>
          </>
        )}

        {step === 3 && (
          <>
            <h2>Your details</h2>
            <div className="booking-fields">
              {CONTACT_FIELDS.map(({ name, label, type, autoComplete, error }) => (
                <div key={name}>
                  <label htmlFor={`booking-${name}`}>
                    {label}
                    <input
                      id={`booking-${name}`}
                      type={type}
                      autoComplete={autoComplete}
                      aria-invalid={!!errors[name]}
                      aria-describedby={errors[name] ? `booking-${name}-error` : undefined}
                      {...register(name)}
                    />
                  </label>
                  {errors[name] && <p className="booking-error" id={`booking-${name}-error`} role="alert">{error}</p>}
                </div>
              ))}
            </div>
            <label htmlFor="booking-notes">
              Notes (optional)
              <textarea id="booking-notes" rows={3} {...register("notes")} />
            </label>
            <div className="booking-summary">
              <p>{summary}</p>
              <strong>{formatKes(payableAmountKes)}</strong>
            </div>
            {paymentError && <p className="booking-error" role="alert">{paymentError}</p>}
            <button disabled={status === "submitting"} type="submit" className="public-button public-button-dark">
              {status === "submitting" ? "Processing payment..." : `Pay ${formatKes(payableAmountKes)} with Paystack`}
            </button>
          </>
        )}

        {step === 4 && (
          <div className="booking-confirmation" role="status">
            <h2>Payment confirmed</h2>
            <p>Reference {confirmationRef}</p>
            {verifyWarning ? <p>{verifyWarning}</p> : <p>Your lesson slot is reserved. A confirmation message will follow shortly.</p>}
          </div>
        )}
      </form>
    </div>
  );
}
