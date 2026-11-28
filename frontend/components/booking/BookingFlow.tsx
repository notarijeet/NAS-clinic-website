"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  CalendarCheck,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Video,
} from "lucide-react";
import { PrimaryButton, SecondaryButton } from "@/components/ui/Button";
import { FormField } from "@/components/ui/FormField";
import { CLINIC_CONFIG } from "@/config/clinic";
import { cn } from "@/lib/utils";
import { ApiError, createAppointment } from "@/services";

const SERVICES = [
  {
    id: "homoeopathy",
    title: "Classical Homoeopathy",
    description:
      "Constitutional case-taking for chronic skin, immunity & systemic care.",
  },
  {
    id: "skin-aesthetics",
    title: "Skin & Aesthetics",
    description:
      "Dermoscopic assessment, HydraFacial MD, peels & scar remodeling.",
  },
  {
    id: "hair-care",
    title: "Hair & Scalp Care",
    description:
      "Trichology diagnostics & targeted scalp restoration protocols.",
  },
  {
    id: "wellness",
    title: "Women's Wellness",
    description:
      "Thyroid, PCOS, hormonal balance & restorative nutrition care.",
  },
  {
    id: "online",
    title: "Online Consultation",
    description:
      "Comprehensive video consultation with Dr. Alfia from anywhere.",
  },
];

const MODES = [
  {
    id: "in-clinic",
    label: "In-Clinic Visit",
    detail: CLINIC_CONFIG.location.shortAddress,
    icon: MapPin,
  },
  {
    id: "online",
    label: "Online Video Call",
    detail: "Link shared upon confirmation",
    icon: Video,
  },
] as const;

interface BookingValues {
  service: string;
  mode: "in-clinic" | "online";
  name: string;
  phone: string;
  email: string;
  preferredDate: string;
  notes: string;
}

type BookingErrors = Partial<Record<keyof BookingValues, string>>;

function normalisePhoneDigits(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }
  return digits;
}

export function BookingFlow() {
  const searchParams = useSearchParams();
  const initialMode =
    searchParams.get("mode") === "online" ? "online" : "in-clinic";
  const initialService =
    initialMode === "online" ? "online" : "homoeopathy";

  const [values, setValues] = useState<BookingValues>({
    service: initialService,
    mode: initialMode,
    name: "",
    phone: "",
    email: "",
    preferredDate: "",
    notes: "",
  });
  const [errors, setErrors] = useState<BookingErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [bookingRef, setBookingRef] = useState<string | null>(null);

  function validate(data: BookingValues): BookingErrors {
    const nextErrors: BookingErrors = {};
    if (!data.service) {
      nextErrors.service = "Please select a consultation service.";
    }
    if (!data.name.trim()) {
      nextErrors.name = "Please enter the patient's full name.";
    }
    if (normalisePhoneDigits(data.phone).length !== 10) {
      nextErrors.phone = "Please enter a valid 10-digit phone number.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!data.preferredDate) {
      nextErrors.preferredDate = "Please select a preferred date.";
    }
    return nextErrors;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitError(null);

    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const response = await createAppointment({
        service: values.service,
        mode: values.mode,
        patientName: values.name.trim(),
        phone: normalisePhoneDigits(values.phone),
        email: values.email.trim().toLowerCase(),
        preferredDate: values.preferredDate,
        notes: values.notes.trim(),
      });
      setBookingRef(response.data.bookingReference);
    } catch (error) {
      setSubmitError(
        error instanceof ApiError
          ? error.message
          : "Unable to submit your appointment request right now. Please confirm via WhatsApp."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  const selectedServiceLabel =
    SERVICES.find((s) => s.id === values.service)?.title ?? values.service;

  if (bookingRef) {
    const whatsappConfirmUrl = CLINIC_CONFIG.getWhatsAppUrl(
      `Hello NAS Clinic, I submitted an appointment request.\nReference: ${bookingRef}\nService: ${selectedServiceLabel}\nMode: ${values.mode === "online" ? "Online Consultation" : "In-Clinic (R.S. Puram)"}\nPreferred Date: ${values.preferredDate}\nName: ${values.name.trim()}`
    );

    return (
      <div
        role="status"
        className="mx-auto max-w-2xl rounded-2xl border border-emerald-200 bg-emerald-50 p-8 sm:p-10"
      >
        <div className="mb-4 flex items-center gap-3 text-emerald-900">
          <CheckCircle2 aria-hidden="true" className="h-7 w-7 text-emerald-700" />
          <h2 className="font-[family-name:var(--font-playfair)] text-[28px] font-normal">
            Appointment Request Received
          </h2>
        </div>

        <p className="mb-6 text-[15px] leading-relaxed text-emerald-900">
          Thank you, <span className="font-semibold">{values.name.trim()}</span>.
          Our clinic team will confirm your exact slot shortly.
        </p>

        <div className="mb-6 space-y-2 rounded-xl border border-emerald-200 bg-white p-5 text-[14px] text-[var(--color-charcoal)]">
          <p>
            <span className="font-semibold text-[var(--color-navy)]">
              Booking Reference:
            </span>{" "}
            <span className="font-mono font-bold text-[var(--color-teal-dark)]">
              {bookingRef}
            </span>
          </p>
          <p>
            <span className="font-semibold text-[var(--color-navy)]">
              Service:
            </span>{" "}
            {selectedServiceLabel}
          </p>
          <p>
            <span className="font-semibold text-[var(--color-navy)]">
              Consultation Mode:
            </span>{" "}
            {values.mode === "online"
              ? "Online Video Consultation"
              : "In-Clinic (R.S. Puram, Coimbatore)"}
          </p>
          <p>
            <span className="font-semibold text-[var(--color-navy)]">
              Preferred Date:
            </span>{" "}
            {values.preferredDate}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <PrimaryButton
            href={whatsappConfirmUrl}
            external
            size="md"
            leftIcon={<MessageCircle aria-hidden="true" className="h-4 w-4" />}
          >
            Confirm via WhatsApp
          </PrimaryButton>
          <SecondaryButton
            type="button"
            size="md"
            onClick={() => {
              setBookingRef(null);
              setValues({
                service: initialService,
                mode: initialMode,
                name: "",
                phone: "",
                email: "",
                preferredDate: "",
                notes: "",
              });
            }}
          >
            Book Another Slot
          </SecondaryButton>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="mx-auto max-w-4xl space-y-10">
      {/* Step 1: Service Selection */}
      <fieldset className="rounded-2xl border border-[var(--color-border-hairline)] bg-white p-6 sm:p-8">
        <legend className="mb-1 px-2 font-[family-name:var(--font-manrope)] text-[12px] font-bold uppercase tracking-[0.12em] text-[var(--color-teal-dark)]">
          Step 1 · Select Consultation Type
        </legend>
        <p className="mb-6 text-[14px] text-[var(--color-muted)]">
          Choose the area you would like to consult Dr. Alfia for.
        </p>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => {
            const isSelected = values.service === service.id;
            return (
              <label
                key={service.id}
                className={cn(
                  "flex cursor-pointer flex-col justify-between rounded-xl border p-4 transition-all",
                  isSelected
                    ? "border-[var(--color-teal)] bg-[var(--color-clinical-blue)]/30 shadow-sm"
                    : "border-[var(--color-border-hairline)] bg-[var(--color-surface-low)] hover:border-[var(--color-teal)]/50"
                )}
              >
                <input
                  type="radio"
                  name="service"
                  value={service.id}
                  checked={isSelected}
                  onChange={() =>
                    setValues((prev) => ({
                      ...prev,
                      service: service.id,
                      mode: service.id === "online" ? "online" : prev.mode,
                    }))
                  }
                  className="sr-only"
                />
                <span className="mb-1.5 font-[family-name:var(--font-manrope)] text-[14px] font-semibold text-[var(--color-navy)]">
                  {service.title}
                </span>
                <span className="text-[12px] leading-relaxed text-[var(--color-muted)]">
                  {service.description}
                </span>
              </label>
            );
          })}
        </div>
        {errors.service && (
          <p role="alert" className="mt-3 text-[13px] text-red-600">
            {errors.service}
          </p>
        )}
      </fieldset>

      {/* Step 2: Consultation Mode */}
      <fieldset className="rounded-2xl border border-[var(--color-border-hairline)] bg-white p-6 sm:p-8">
        <legend className="mb-1 px-2 font-[family-name:var(--font-manrope)] text-[12px] font-bold uppercase tracking-[0.12em] text-[var(--color-teal-dark)]">
          Step 2 · Choose Consultation Mode
        </legend>
        <p className="mb-6 text-[14px] text-[var(--color-muted)]">
          Visit our R.S. Puram sanctuary in person or consult online via video.
        </p>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {MODES.map((mode) => {
            const isSelected = values.mode === mode.id;
            return (
              <label
                key={mode.id}
                className={cn(
                  "flex cursor-pointer items-center gap-4 rounded-xl border p-5 transition-all",
                  isSelected
                    ? "border-[var(--color-teal)] bg-[var(--color-clinical-blue)]/30 shadow-sm"
                    : "border-[var(--color-border-hairline)] bg-[var(--color-surface-low)] hover:border-[var(--color-teal)]/50"
                )}
              >
                <input
                  type="radio"
                  name="mode"
                  value={mode.id}
                  checked={isSelected}
                  onChange={() =>
                    setValues((prev) => ({ ...prev, mode: mode.id }))
                  }
                  className="sr-only"
                />
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-[var(--color-teal-dark)]">
                  <mode.icon aria-hidden="true" className="h-5 w-5" />
                </div>
                <div>
                  <span className="block font-[family-name:var(--font-manrope)] text-[14px] font-semibold text-[var(--color-navy)]">
                    {mode.label}
                  </span>
                  <span className="text-[12px] text-[var(--color-muted)]">
                    {mode.detail}
                  </span>
                </div>
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* In-clinic hours info banner — shown when in-clinic mode is active */}
      {values.mode === "in-clinic" && (
        <div className="rounded-xl border border-[var(--color-border-hairline)] bg-[var(--color-clinical-blue)]/20 p-4 text-[13px] text-[var(--color-navy)]">
          <span className="font-semibold">In-clinic hours:</span>{" "}
          {CLINIC_CONFIG.hours.weekdaysDisplay} &middot;{" "}
          {CLINIC_CONFIG.hours.sundayDisplay}
          <span className="ml-1 italic text-[var(--color-muted)]">
            ({CLINIC_CONFIG.hours.note})
          </span>
        </div>
      )}

      {/* Step 3: Patient Details */}
      <div className="rounded-2xl border border-[var(--color-border-hairline)] bg-white p-6 sm:p-8">
        <p className="mb-1 font-[family-name:var(--font-manrope)] text-[12px] font-bold uppercase tracking-[0.12em] text-[var(--color-teal-dark)]">
          Step 3 · Patient Details
        </p>
        <p className="mb-6 text-[14px] text-[var(--color-muted)]">
          Provide your contact information so our team can confirm your slot.
        </p>

        {submitError && (
          <div
            role="alert"
            className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-[14px] text-red-900"
          >
            <AlertCircle
              aria-hidden="true"
              className="mt-0.5 h-5 w-5 shrink-0 text-red-600"
            />
            <div>
              <p>{submitError}</p>
              <a
                href={CLINIC_CONFIG.getWhatsAppUrl(
                  `Hello NAS Clinic, I would like to book ${selectedServiceLabel} (${values.mode}) on ${values.preferredDate || "an upcoming date"}. Name: ${values.name.trim()}`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-block font-semibold underline underline-offset-2"
              >
                Book directly on WhatsApp instead
              </a>
            </div>
          </div>
        )}

        <div className="space-y-5">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <FormField
              id="booking-name"
              label="Patient Full Name"
              required
              placeholder="Your full name"
              value={values.name}
              onChange={(e) =>
                setValues((prev) => ({ ...prev, name: e.target.value }))
              }
              error={errors.name}
            />
            <FormField
              id="booking-phone"
              label="Phone / WhatsApp Number"
              type="tel"
              required
              placeholder="+91 98765 43210"
              value={values.phone}
              onChange={(e) =>
                setValues((prev) => ({ ...prev, phone: e.target.value }))
              }
              error={errors.phone}
            />
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <FormField
              id="booking-email"
              label="Email Address"
              type="email"
              required
              placeholder="you@example.com"
              value={values.email}
              onChange={(e) =>
                setValues((prev) => ({ ...prev, email: e.target.value }))
              }
              error={errors.email}
            />
            <FormField
              id="booking-date"
              label="Preferred Date"
              type="date"
              required
              value={values.preferredDate}
              onChange={(e) =>
                setValues((prev) => ({ ...prev, preferredDate: e.target.value }))
              }
              error={errors.preferredDate}
            />
          </div>

          <FormField
            id="booking-notes"
            as="textarea"
            label="Primary Concern or Notes (Optional)"
            rows={3}
            placeholder="Briefly share your main concern or preferred time of day..."
            value={values.notes}
            onChange={(e) =>
              setValues((prev) => ({ ...prev, notes: e.target.value }))
            }
          />
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--color-border-hairline)] pt-6">
          <p className="text-[13px] text-[var(--color-muted)]">
            No advance payment required to request a slot.
          </p>
          <PrimaryButton
            type="submit"
            size="lg"
            disabled={isSubmitting}
            rightIcon={<CalendarCheck aria-hidden="true" className="h-4 w-4" />}
          >
            {isSubmitting ? "Submitting..." : "Request Appointment"}
          </PrimaryButton>
        </div>
      </div>
    </form>
  );
}
