"use client";

import * as m from "framer-motion/m";
import { SendHorizontal } from "lucide-react";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { DemoLabel } from "@/components/ui/section-intro";
import { cn } from "@/lib/cn";
import { demoBusiness, openingTurn, respond, type Captured, type ChatState } from "@/lib/receptionist";

type Message = { id: number; from: "assistant" | "visitor"; text: string };
const opening: Message[] = [{ id: 0, from: "assistant", text: openingTurn.reply }];

export function ReceptionistDemo() {
  const [messages, setMessages] = useState<Message[]>(opening);
  const [chat, setChat] = useState<ChatState>(openingTurn.state);
  const [suggestions, setSuggestions] = useState(openingTurn.suggestions);
  const [draft, setDraft] = useState("");
  const [typing, setTyping] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const log = useRef<HTMLDivElement>(null);
  const nextId = useRef(1);
  const id = useId();

  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    // Scrolls the conversation only, never the page.
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [messages, typing]);

  const reset = () => {
    clearTimeout(timer.current);
    setTyping(false);
    setDraft("");
    setMessages(opening);
    setChat(openingTurn.state);
    setSuggestions(openingTurn.suggestions);
  };

  const send = (raw: string) => {
    const text = raw.trim();
    if (!text || typing) return;
    if (/^start over$/i.test(text)) return reset();
    const next = respond(chat, text);
    setMessages((list) => [...list, { id: nextId.current++, from: "visitor", text }]);
    setDraft("");
    setTyping(true);
    timer.current = setTimeout(() => {
      setTyping(false);
      setMessages((list) => [...list, { id: nextId.current++, from: "assistant", text: next.reply }]);
      setChat(next.state);
      setSuggestions(next.suggestions);
    }, 650);
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    send(draft);
  };

  return (
    <div className="grid overflow-hidden rounded-md border border-line bg-panel lg:grid-cols-[1.7fr_1fr]">
      <div className="flex min-w-0 flex-col">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-line px-5 py-3.5">
          <p><span className="font-medium">{demoBusiness}</span> <span className="text-muted">(fictional)</span></p>
          <DemoLabel>Text demo, not a live phone line</DemoLabel>
        </div>

        <div ref={log} role="log" aria-label="Demo conversation" tabIndex={0} className="flex h-96 flex-col gap-3 overflow-y-auto overscroll-contain p-5 -outline-offset-2">
          {messages.map((message) => (
            <m.div
              key={message.id}
              initial={message.id === 0 ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className={cn("max-w-[85%] rounded-md px-4 py-3 leading-relaxed [overflow-wrap:anywhere]", message.from === "visitor" ? "self-end bg-accent text-ink" : "self-start bg-raised")}
            >
              <span className="sr-only">{message.from === "visitor" ? "You: " : "Receptionist: "}</span>
              {message.text}
            </m.div>
          ))}
          {typing && (
            <div className="flex gap-1.5 self-start rounded-md bg-raised px-4 py-4.5" aria-hidden="true">
              {[0, 1, 2].map((dot) => <span key={dot} className="size-1.5 animate-pulse rounded-full bg-muted" style={{ animationDelay: `${dot * 160}ms` }} />)}
            </div>
          )}
        </div>

        <div className="border-t border-line p-5">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Suggested replies">
            {suggestions.map((suggestion) => (
              <button key={suggestion} type="button" aria-disabled={typing} onClick={() => send(suggestion)} className="min-h-11 rounded-sm border border-line-strong px-3.5 text-left text-[0.9375rem] transition-colors hover:border-text hover:bg-raised">
                {suggestion}
              </button>
            ))}
          </div>
          <form onSubmit={onSubmit} className="mt-3 flex gap-2">
            <label htmlFor={`${id}-message`} className="sr-only">Your message</label>
            <input
              id={`${id}-message`}
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              maxLength={200}
              autoComplete="off"
              placeholder="Type a message"
              className="min-h-12 w-full min-w-0 rounded-sm border border-line-strong bg-ink px-4 text-base placeholder:text-muted"
            />
            <button type="submit" aria-label="Send message" className="grid size-12 shrink-0 place-items-center rounded-sm bg-accent text-ink transition-colors hover:bg-accent-hover">
              <SendHorizontal aria-hidden="true" className="size-5" />
            </button>
          </form>
          <p className="mt-3 text-sm text-muted">Scripted demo that runs in your browser. Nothing is sent or saved, so made-up details are fine.</p>
        </div>
      </div>
      <OwnerView captured={chat.captured} complete={chat.step === "done" && Boolean(chat.captured.phone)} />
    </div>
  );
}

const fields: { key: keyof Captured; label: string }[] = [
  { key: "need", label: "Needs" },
  { key: "name", label: "Name" },
  { key: "phone", label: "Phone" },
  { key: "preferredTime", label: "Requested time" },
];

function OwnerView({ captured, complete }: { captured: Captured; complete: boolean }) {
  return (
    <aside aria-label="What the business owner receives" className="border-t border-line bg-ink p-5 sm:p-7 lg:border-t-0 lg:border-l">
      <h3 className="text-lg font-medium">What the owner receives</h3>
      <p className="mt-1 text-[0.9375rem] text-muted">Fills in as you chat.</p>
      <dl className="mt-6">
        {fields.map(({ key, label }) => (
          <div key={key} className="border-b border-line py-3.5">
            <dt className="text-sm text-muted">{label}</dt>
            <dd className="mt-1 min-h-6 [overflow-wrap:anywhere]">
              {captured[key] || <span className="text-muted">Not yet given</span>}
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-5 min-h-6 font-medium" role="status">
        {captured.urgent && "Marked urgent. "}
        {complete && (captured.urgent ? "Call back first." : "Ready for you to confirm.")}
      </p>
    </aside>
  );
}
