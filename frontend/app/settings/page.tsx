"use client";

import { useState } from "react";
import { UserProfile } from "@clerk/nextjs";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function SettingsPage() {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  return (
    <div className="mx-auto max-w-2xl px-8 py-10">
      <h1 className="font-display text-2xl font-medium">Settings</h1>
      <p className="mt-1 text-sm text-ink-900/50 dark:text-white/40">
        Manage your profile, security, and appearance.
      </p>

      <div className="mt-8 space-y-6">
        {/* Profile info, email, and password are now managed by Clerk directly. */}
        <UserProfile
          routing="hash"
          appearance={{
            elements: {
              rootBox: "w-full",
              card: "shadow-none border border-ink-100 dark:border-canvas-border w-full",
            },
          }}
        />

        <Card>
          <CardContent className="pt-6">
            <CardTitle>Appearance</CardTitle>
            <p className="mt-1 text-sm text-ink-900/50 dark:text-white/40">Choose how Scriptor AI looks on this device.</p>
            <div className="mt-4 flex gap-2">
              <Button
                size="sm"
                variant={theme === "light" ? "primary" : "secondary"}
                onClick={() => {
                  setTheme("light");
                  document.documentElement.classList.remove("dark");
                }}
              >
                Light
              </Button>
              <Button
                size="sm"
                variant={theme === "dark" ? "primary" : "secondary"}
                onClick={() => {
                  setTheme("dark");
                  document.documentElement.classList.add("dark");
                }}
              >
                Dark
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
