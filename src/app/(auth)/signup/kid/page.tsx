"use client";

import { KidSignupForm } from "@/components/auth/kid-signup-form";
import Link from "next/link";

export default function KidSignupPage() {
  return (
    <div>
      <KidSignupForm />
      <p className="text-center text-sm text-muted-foreground font-body mt-5">
        Already have an account?{" "}
        <Link href="/login" className="text-primary font-semibold hover:underline">
          Log in
        </Link>
      </p>
    </div>
  );
}
