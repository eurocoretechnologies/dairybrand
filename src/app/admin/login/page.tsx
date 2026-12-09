import type { Metadata } from "next";
import { LogoImage } from "@/components/layout/site-header";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <main className="flex flex-1 items-center justify-center px-4 py-16">
      <div className="w-full max-w-sm">
        <LogoImage priority className="w-[120px]" />
        <h1 className="mt-8 font-display text-4xl text-primary">Owner sign in</h1>
        <p className="mt-2 text-muted">See and manage your orders.</p>
        <LoginForm />
      </div>
    </main>
  );
}
