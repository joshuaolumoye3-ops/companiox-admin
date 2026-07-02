import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { Check, Lock } from "lucide-react";
import clsx from "clsx";
import { useAuthStore } from "@/store/authStore";

export function SignInPage() {
  const navigate = useNavigate();
  const login = useAuthStore((s) => s.login);

  const [email, setEmail] = useState("admin@cleannow.de");
  const [password, setPassword] = useState("");
  const [keepSignedIn, setKeepSignedIn] = useState(true);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    // TEMP: stand-in for the real sign-in flow until the API is wired up.
    login({ id: "1", name: "Admin", email, role: "super_admin" }, "temp-token");
    navigate("/dashboard");
  }

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-brand-navy px-4">
      {/* decorative background circles */}
      <div className="pointer-events-none absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full bg-white/5" />
      <div className="pointer-events-none absolute -bottom-32 -left-24 w-[360px] h-[360px] rounded-full bg-white/5" />

      <div className="relative w-full max-w-md bg-surface rounded-3xl shadow-xl p-10">
        {/* logo */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-xl bg-brand-blue flex items-center justify-center text-white font-bold text-lg shrink-0">
            C
          </div>
          <div>
            <p className="font-bold text-text-primary leading-none">CleanNow</p>
            <p className="text-xs text-text-secondary mt-1">Admin Portal</p>
          </div>
        </div>

        <h1 className="text-2xl font-bold text-text-primary">Welcome back</h1>
        <p className="mt-1 text-sm text-text-secondary">
          Sign in to your admin account
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="email"
              className="block mb-1.5 text-xs font-semibold uppercase tracking-wide text-text-secondary"
            >
              Email address
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-brand-blue px-3 py-2.5 text-sm text-text-primary outline-none focus:ring-2 focus:ring-brand-blue/20"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block mb-1.5 text-xs font-semibold uppercase tracking-wide text-text-secondary"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••"
              className="w-full rounded-lg border border-border bg-surface-muted px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
            />
          </div>

          <div className="flex items-center justify-between text-sm">
            <button
              type="button"
              onClick={() => setKeepSignedIn((v) => !v)}
              className="flex items-center gap-2 text-text-secondary"
            >
              <span
                className={clsx(
                  "flex h-4 w-4 items-center justify-center rounded border transition-colors",
                  keepSignedIn
                    ? "bg-brand-blue border-brand-blue"
                    : "border-border bg-white",
                )}
              >
                {keepSignedIn && (
                  <Check size={11} strokeWidth={3} className="text-white" />
                )}
              </span>
              Keep me signed in
            </button>

            <button
              type="button"
              className="font-medium text-brand-blue hover:underline"
            >
              Forgot password?
            </button>
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-brand-blue py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-blue-dark"
          >
            Sign In to Admin Panel
          </button>
        </form>

        <div className="mt-6 flex items-center gap-3">
          <span className="h-px flex-1 bg-border" />
          <span className="text-xs text-text-muted">Secure admin access</span>
          <span className="h-px flex-1 bg-border" />
        </div>

        <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-text-muted">
          <Lock size={12} />
          Protected by two-factor authentication
        </p>
      </div>
    </div>
  );
}
