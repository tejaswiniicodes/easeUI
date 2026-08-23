import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/Button/Button";
import { Checkbox } from "@/components/Checkbox";
import { Input } from "@/components/Input/Input";
import { PasswordInput } from "@/components/Input/PasswordInput";

export default function LoginFormPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(false);
    if (!/^\S+@\S+\.\S+$/.test(email) || !password) {
      setError("Enter an email address and password to continue.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  return (
    <div className="max-w-xl py-3 sm:py-6">
      <header className="mb-8">
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.16em] text-[var(--primary)]">Forms</p>
        <h1 className="text-3xl font-bold tracking-tight text-[var(--foreground)]">Login Form</h1>
        <p className="mt-2 text-[var(--muted-foreground)]">A focused sign-in flow with a clear validation state.</p>
      </header>
      <div className="max-w-md rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-6">
        <form onSubmit={submit} className="space-y-5" noValidate>
          <Input label="Email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="john@example.com" />
          <div>
            <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-[var(--text)]">Password</label>
            <PasswordInput id="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Enter your password" />
          </div>
          <Checkbox label="Remember me" checked={rememberMe} onChange={(event) => setRememberMe(event.target.checked)} />
          {error && <p role="alert" className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-700 dark:text-red-300">{error}</p>}
          <Button type="submit" className="w-full">Sign in</Button>
        </form>
        {submitted && <p role="status" className="mt-5 flex items-center gap-2 text-sm text-emerald-700 dark:text-emerald-300"><CheckCircle2 size={17} /> Signed in as {email}{rememberMe ? " — this device will be remembered." : "."}</p>}
      </div>
    </div>
  );
}
