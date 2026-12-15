"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useForm, type UseFormRegisterReturn } from "react-hook-form";
import type { z } from "zod";
import {
  account,
  forgotSchema,
  loginSchema,
  registerSchema,
  resetSchema,
  safeNext,
  useAccount,
} from "@/lib/account";
import { toast } from "@/lib/toast";
import { Field } from "./field";

/** The page to return to, and the same page carried over to the other form. */
function useNext() {
  const next = safeNext(useSearchParams().get("next"));
  const carry = next === "/" ? "" : `?next=${encodeURIComponent(next)}`;
  return { next, carry };
}

const described = (id: string, error?: string) => ({
  id,
  "aria-invalid": Boolean(error),
  "aria-describedby": error ? `${id}-error` : undefined,
});

function PasswordInput({
  error,
  isNew,
  field,
}: {
  error?: string;
  isNew?: boolean;
  field: UseFormRegisterReturn;
}) {
  const [shown, setShown] = useState(false);
  const Icon = shown ? EyeOff : Eye;
  return (
    <div className="relative">
      <input
        {...field}
        {...described("password", error)}
        type={shown ? "text" : "password"}
        autoComplete={isNew ? "new-password" : "current-password"}
        autoCapitalize="none"
        spellCheck={false}
        className="field pr-12"
      />
      <button
        type="button"
        onClick={() => setShown(!shown)}
        aria-label={shown ? "Hide password" : "Show password"}
        className="absolute inset-y-0 right-0 grid w-12 place-items-center text-muted hover:text-ink"
      >
        <Icon className="size-5" aria-hidden="true" />
      </button>
    </div>
  );
}

function AlreadyIn({ name, next }: { name: string; next: string }) {
  return (
    <div>
      <h1 className="text-3xl md:text-4xl">You&apos;re logged in</h1>
      <p className="mt-2 break-words text-muted">as {name}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link href={next} className="btn btn-primary">
          {next === "/checkout" ? "Continue to checkout" : "Continue shopping"}
        </Link>
        <button type="button" onClick={account.logOut} className="btn btn-quiet">
          Log out
        </button>
      </div>
    </div>
  );
}

export function LoginForm() {
  const router = useRouter();
  const user = useAccount();
  const { next, carry } = useNext();
  const [leaving, setLeaving] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<z.input<typeof loginSchema>, unknown, z.output<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  if (user && !leaving) return <AlreadyIn name={user.name || user.email} next={next} />;

  return (
    <>
      <h1 className="text-3xl md:text-4xl">Log in</h1>
      <p className="mt-2 text-muted">
        New to Shopend?{" "}
        <Link href={`/register${carry}`} className="link text-ink">
          Create an account
        </Link>
      </p>
      {/* POST, so a password can never end up in the address bar if JavaScript is slow. */}
      <form
        noValidate
        method="post"
        onSubmit={handleSubmit(({ email }) => {
          setLeaving(true);
          account.logIn({ name: "", email, mobile: "" });
          toast("You're logged in.");
          router.replace(next);
        })}
        className="mt-7 space-y-5"
      >
        <Field id="email" label="Email" error={errors.email?.message}>
          <input
            {...register("email")}
            {...described("email", errors.email?.message)}
            type="email"
            autoComplete="username"
            className="field"
          />
        </Field>
        <Field id="password" label="Password" error={errors.password?.message}>
          <PasswordInput field={register("password")} error={errors.password?.message} />
        </Field>
        <Link href={`/forgot-password${carry}`} className="link inline-block py-1">
          Forgot your password?
        </Link>
        <button type="submit" disabled={leaving} className="btn btn-primary min-h-12 w-full">
          Log in
        </button>
      </form>
      <p className="mt-4 text-sm text-muted">
        Preview shop: any email and password will work. Your password isn&apos;t saved or sent.
      </p>
    </>
  );
}

export function RegisterForm() {
  const router = useRouter();
  const user = useAccount();
  const { next, carry } = useNext();
  const [leaving, setLeaving] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<z.input<typeof registerSchema>, unknown, z.output<typeof registerSchema>>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: "", email: "", mobile: "", password: "" },
  });

  if (user && !leaving) return <AlreadyIn name={user.name || user.email} next={next} />;

  return (
    <>
      <h1 className="text-3xl md:text-4xl">Create an account</h1>
      <p className="mt-2 text-muted">
        Already have one?{" "}
        <Link href={`/login${carry}`} className="link text-ink">
          Log in
        </Link>
      </p>
      <form
        noValidate
        method="post"
        onSubmit={handleSubmit((details) => {
          setLeaving(true);
          account.logIn(details);
          toast(`Welcome, ${details.name.split(/\s+/)[0]}.`);
          router.replace(next);
        })}
        className="mt-7 space-y-5"
      >
        <Field id="name" label="Full name" error={errors.name?.message}>
          <input
            {...register("name")}
            {...described("name", errors.name?.message)}
            autoComplete="name"
            className="field"
          />
        </Field>
        <Field id="email" label="Email" error={errors.email?.message}>
          <input
            {...register("email")}
            {...described("email", errors.email?.message)}
            type="email"
            autoComplete="username"
            className="field"
          />
        </Field>
        <Field
          id="mobile"
          label="Mobile number"
          hint="Fills in your details at checkout."
          error={errors.mobile?.message}
        >
          <input
            {...register("mobile")}
            {...described("mobile", errors.mobile?.message)}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="01712 345678"
            className="field"
          />
        </Field>
        <Field
          id="password"
          label="Password"
          hint="At least 8 characters."
          error={errors.password?.message}
        >
          <PasswordInput field={register("password")} error={errors.password?.message} isNew />
        </Field>
        <button type="submit" disabled={leaving} className="btn btn-primary min-h-12 w-full">
          Create account
        </button>
      </form>
      <p className="mt-4 text-sm text-muted">
        Preview shop: no real account is made. Your name, email and mobile stay in this browser tab,
        and your password isn&apos;t saved or sent.
      </p>
    </>
  );
}

export function ForgotForm() {
  const { carry } = useNext();
  const [sentTo, setSentTo] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<z.input<typeof forgotSchema>, unknown, z.output<typeof forgotSchema>>({
    resolver: zodResolver(forgotSchema),
    defaultValues: { email: "" },
  });

  if (sentTo)
    return (
      <div>
        <h1
          ref={(title) => title?.focus()}
          tabIndex={-1}
          className="text-3xl outline-none md:text-4xl"
        >
          Check your email
        </h1>
        {/* The same words whether or not the account exists, so nobody can test who shops here. */}
        <p className="mt-2 text-muted">
          If there&apos;s an account for <strong className="break-words text-ink">{sentTo}</strong>,
          you&apos;ll get a link to choose a new password. It can take a few minutes, so check your
          spam folder too.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href={`/login${carry}`} className="btn btn-primary">
            Back to login
          </Link>
          <button type="button" onClick={() => setSentTo("")} className="btn btn-quiet">
            Use another email
          </button>
        </div>
        <p className="mt-6 rounded-lg border border-line bg-soft p-4 text-sm">
          Preview shop: no email was sent.{" "}
          <Link href={`/reset-password?key=sample${carry.replace("?", "&")}`} className="link">
            Open the page the link leads to
          </Link>
        </p>
      </div>
    );

  return (
    <>
      <h1 className="text-3xl md:text-4xl">Forgot your password?</h1>
      <p className="mt-2 text-muted">
        Enter your email and we&apos;ll send a link to choose a new one.
      </p>
      <form
        noValidate
        method="post"
        onSubmit={handleSubmit(({ email }) => setSentTo(email))}
        className="mt-7 space-y-5"
      >
        <Field id="email" label="Email" error={errors.email?.message}>
          <input
            {...register("email")}
            {...described("email", errors.email?.message)}
            type="email"
            autoComplete="username"
            className="field"
          />
        </Field>
        <button type="submit" className="btn btn-primary min-h-12 w-full">
          Send the link
        </button>
      </form>
      <p className="mt-5">
        <Link href={`/login${carry}`} className="link">
          Back to login
        </Link>
      </p>
    </>
  );
}

export function ResetForm() {
  const router = useRouter();
  const { carry } = useNext();
  const key = useSearchParams().get("key");
  const [leaving, setLeaving] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<z.input<typeof resetSchema>, unknown, z.output<typeof resetSchema>>({
    resolver: zodResolver(resetSchema),
    defaultValues: { password: "" },
  });

  // Django will also refuse keys that are used, expired or made up.
  if (!key)
    return (
      <div>
        <h1 className="text-3xl md:text-4xl">This link doesn&apos;t work</h1>
        <p className="mt-2 text-muted">
          It may be incomplete or out of date. Ask for a new one to choose your password.
        </p>
        <Link href={`/forgot-password${carry}`} className="btn btn-primary mt-6">
          Get a new link
        </Link>
      </div>
    );

  return (
    <>
      <h1 className="text-3xl md:text-4xl">Choose a new password</h1>
      <p className="mt-2 text-muted">You&apos;ll use it the next time you log in.</p>
      <form
        noValidate
        method="post"
        onSubmit={handleSubmit(() => {
          setLeaving(true);
          account.logOut();
          toast("Password changed. Log in with the new one.");
          router.replace(`/login${carry}`);
        })}
        className="mt-7 space-y-5"
      >
        <Field
          id="password"
          label="New password"
          hint="At least 8 characters."
          error={errors.password?.message}
        >
          <PasswordInput field={register("password")} error={errors.password?.message} isNew />
        </Field>
        <button type="submit" disabled={leaving} className="btn btn-primary min-h-12 w-full">
          Save new password
        </button>
      </form>
      <p className="mt-4 text-sm text-muted">
        Preview shop: no password is really changed, saved or sent.
      </p>
    </>
  );
}
