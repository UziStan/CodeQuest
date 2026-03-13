"use client";

import { ParentSignupForm } from "@/components/auth/parent-signup-form";
import Link from "next/link";

export default function ParentSignupPage() {
  return (
    <div>
      <ParentSignupForm />
      <p className="text-center text-sm text-muted-foreground font-body mt-5">
        Already have an account?{" "}
        <Link href="/login" className="text-primary font-semibold hover:underline">
          Log in
        </Link>
      </p>
    </div>
  );
}
