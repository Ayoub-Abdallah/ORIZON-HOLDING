"use client";

import { Check } from "lucide-react";
import { Arrow } from "@/components/design/icons";
import s from "@/components/site/chrome.module.css";
import { useLeadSubmit } from "./fields";

/** Compact newsletter form in the footer. Subscribers land in the /admin inbox. */
export function Subscribe() {
  const { state, error, fields, submit } = useLeadSubmit();

  return (
    <form
      noValidate
      className={s.subscribe}
      onSubmit={async (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        if (await submit({ kind: "newsletter", email: new FormData(form).get("email") })) form.reset();
      }}
    >
      <div>
        <input name="email" type="email" required autoComplete="email" placeholder="Your email address" aria-label="Your email address" />
        <button type="submit" disabled={state === "sending"} aria-label="Subscribe">
          {state === "done" ? <Check /> : <Arrow />}
        </button>
      </div>
      <p role="status">{state === "done" ? "You’re subscribed. Welcome aboard." : state === "error" ? (fields.email ? "Please enter a valid email address." : error) : ""}</p>
    </form>
  );
}
