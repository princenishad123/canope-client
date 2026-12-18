"use client";

import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, ClipboardEvent, FormEvent, KeyboardEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Loader2, Mail } from "lucide-react";
import GoogleAuthButton from "./GoogleSignin";
import LoadingButton from "../ui/LoadingButton";
import { httpRequest } from "@/lib/httpRequest";

type Step = "email" | "otp";

const OTP_LENGTH = 6;
const RESEND_COOLDOWN = 30; // seconds
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const emptyOtp = (): string[] => Array<string>(OTP_LENGTH).fill("");

function getErrorMessage(error: unknown): string {
  const err = error as { response?: { data?: { message?: string } } };
  return err?.response?.data?.message ?? "Something went wrong. Please try again.";
}

export default function SignInForm() {
  const router = useRouter();
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  const [step, setStep] = useState<Step>("email");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState<string[]>(emptyOtp);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [cooldown, setCooldown] = useState(0);

  const isOtpComplete = otp.every(Boolean);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setTimeout(() => setCooldown((value) => value - 1), 1000);
    return () => clearTimeout(timer);
  }, [cooldown]);

  const focusInput = (index: number) => inputRefs.current[index]?.focus();

  const sendOtp = async (address: string): Promise<boolean> => {
    setError("");
    setIsLoading(true);
    try {
      await httpRequest.post("/auth/send-otp", { email: address });
      setCooldown(RESEND_COOLDOWN);
      return true;
    } catch (err) {
      setError(getErrorMessage(err));
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const handleEmailSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isLoading) return;

    const trimmed = email.trim();
    if (!EMAIL_REGEX.test(trimmed)) {
      setError("Please enter a valid email address.");
      return;
    }

    setEmail(trimmed);
    if (await sendOtp(trimmed)) setStep("otp");
  };

  const handleOtpSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!isOtpComplete || isLoading) return;

    setError("");
    setIsLoading(true);
    try {
      await httpRequest.post("/auth/verify", { email, otp: otp.join("") });
      // Keep the loader on while the next page opens
      router.replace("/");
      router.refresh();
    } catch (err) {
      setError(getErrorMessage(err));
      setOtp(emptyOtp());
      focusInput(0);
      setIsLoading(false);
    }
  };

  const fillOtp = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, OTP_LENGTH);
    if (!digits) return;
    setOtp(emptyOtp().map((_, i) => digits[i] ?? ""));
    focusInput(Math.min(digits.length, OTP_LENGTH - 1));
  };

  const handleOtpChange = (index: number, e: ChangeEvent<HTMLInputElement>) => {
    const digits = e.target.value.replace(/\D/g, "");

    // SMS or email autofill puts the whole code into one box
    if (digits.length >= OTP_LENGTH) {
      fillOtp(digits);
      return;
    }

    const digit = digits.replace(otp[index], "").slice(-1) || digits.slice(-1);
    setOtp((prev) => prev.map((value, i) => (i === index ? digit : value)));
    setError("");
    if (digit && index < OTP_LENGTH - 1) focusInput(index + 1);
  };

  const handleOtpKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) focusInput(index - 1);
    if (e.key === "ArrowLeft" && index > 0) focusInput(index - 1);
    if (e.key === "ArrowRight" && index < OTP_LENGTH - 1) focusInput(index + 1);
  };

  const handleOtpPaste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    fillOtp(e.clipboardData.getData("text"));
  };

  const handleResend = async () => {
    if (await sendOtp(email)) {
      setOtp(emptyOtp());
      focusInput(0);
    }
  };

  const handleChangeEmail = () => {
    setOtp(emptyOtp());
    setError("");
    setStep("email");
  };

  return (
    <div className="w-full max-w-md">
      <div className="text-center">
        <span className="inline-flex items-center rounded-full bg-[#eef5ff] px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#0160fd]">
          {step === "email" ? "Welcome back" : "Verify email"}
        </span>
        <h1 className="mt-4 font-[family-name:var(--font-league-spartan)] text-4xl font-extrabold text-slate-900 sm:text-5xl">
          {step === "email" ? "Sign in to Canope" : "Enter your code"}
        </h1>
        <p className="mt-3 text-sm text-slate-500 sm:text-base">
          {step === "email" ? (
            "Continue with Google or use your email."
          ) : (
            <>
              We sent a {OTP_LENGTH}-digit code to{" "}
              <span className="break-all font-semibold text-slate-900">{email}</span>
            </>
          )}
        </p>
      </div>

      {step === "email" ? (
        <div className="mt-10">
          <GoogleAuthButton />

          <div className="my-7 flex items-center gap-3 text-xs font-medium uppercase tracking-widest text-slate-400">
            <span className="h-px flex-1 bg-slate-200" />
            or
            <span className="h-px flex-1 bg-slate-200" />
          </div>

          <form onSubmit={handleEmailSubmit} noValidate>
            <label htmlFor="email" className="sr-only">
              Email address
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
              <input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError("");
                }}
                className="w-full rounded-full border border-slate-200 bg-white py-4 pl-14 pr-5 text-sm text-slate-900 outline-none transition-colors duration-300 placeholder:text-slate-400 focus:border-[#0160fd]"
              />
            </div>
            {error && (
              <p role="alert" className="mt-2 pl-5 text-xs font-medium text-red-500">
                {error}
              </p>
            )}

            <LoadingButton text="Next" isLoading={isLoading} />
          </form>
        </div>
      ) : (
        <form onSubmit={handleOtpSubmit} className="mt-10">
          <div className="flex justify-between gap-2 sm:gap-3">
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={(el) => {
                  inputRefs.current[index] = el;
                }}
                type="text"
                inputMode="numeric"
                autoFocus={index === 0}
                autoComplete={index === 0 ? "one-time-code" : "off"}
                aria-label={`Digit ${index + 1}`}
                value={digit}
                onChange={(e) => handleOtpChange(index, e)}
                onKeyDown={(e) => handleOtpKeyDown(index, e)}
                onPaste={handleOtpPaste}
                onFocus={(e) => e.target.select()}
                className="h-12 w-full min-w-0 rounded-2xl border border-slate-200 bg-white text-center text-xl font-bold text-slate-900 outline-none transition-colors duration-300 focus:border-[#0160fd] sm:h-14"
              />
            ))}
          </div>

          {error && (
            <p role="alert" className="mt-3 text-center text-xs font-medium text-red-500">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={!isOtpComplete || isLoading}
            className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-[#0160fd] px-6 py-4 text-sm font-bold uppercase tracking-wide text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0150d4] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
          >
            {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
            Verify &amp; continue
          </button>

          <div className="mt-6 flex items-center justify-between text-sm">
            <button
              type="button"
              onClick={handleChangeEmail}
              disabled={isLoading}
              className="inline-flex items-center gap-1.5 font-medium text-slate-500 transition-colors duration-300 hover:text-[#0160fd] disabled:opacity-50"
            >
              <ArrowLeft className="h-4 w-4" />
              Change email
            </button>
            <button
              type="button"
              onClick={handleResend}
              disabled={isLoading || cooldown > 0}
              className="font-semibold text-[#0160fd] transition-opacity duration-300 hover:opacity-70 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {cooldown > 0 ? `Resend in ${cooldown}s` : "Resend code"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}