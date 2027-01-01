"use client";

import type { ComponentProps } from "react";
import { MessageCircle } from "lucide-react";
import { openChat } from "@/components/site/reveal";
import { Button } from "./primitives";

export function ChatButton({ label = "Ask the AI concierge", variant = "glass" }: { label?: string; variant?: ComponentProps<typeof Button>["variant"] }) {
  return (
    <Button type="button" variant={variant} onClick={openChat}>
      <MessageCircle strokeWidth={1.9} /> {label}
    </Button>
  );
}
