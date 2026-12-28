"use client";

import * as m from "framer-motion/m";
import { SendHorizontal } from "lucide-react";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { DemoLabel } from "@/components/ui/section-intro";
import { cn } from "@/lib/cn";
import { summarize, type Captured, type ChatState } from "@/lib/receptionist/engine";
import { getIndustry, industries, type IndustryId } from "@/lib/receptionist/industries";
import { simulatedReceptionist, type ReceptionistProvider } from "@/lib/receptionist/provider";

type Message = { id: number; from: "assistant" | "visitor"; text: string };

export function ReceptionistDemo({ provider = simulatedReceptionist }: { provider?: ReceptionistProvider }) {
  const [industry, setIndustry] = useState<IndustryId>("plumbing");
  const [session, setSession] = useState(0);
  return (
    <div className="overflow-hidden rounded-md border border-line bg-panel">
      <fieldset className="border-b border-line px-5 pt-4 pb-5">
        <legend className="float-left mb-3 w-full font-medium">Choose a type of business</legend>
        <div className="clear-both flex flex-wrap gap-2">
          {industries.map((item) => (
            <label
              key={item.id}
              className={cn(
                "flex min-h-11 cursor-pointer items-center rounded-sm border px-4 transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-accent-hover",
                item.id === industry ? "border-accent bg-accent font-medium text-ink" : "border-line-strong hover:border-text",
              )}
            >
              <input type="radio" name="receptionist-industry" value={item.id} checked={item.id === industry} onChange={() => setIndustry(item.id)} className="sr-only" />
              {item.label}
            </label>
          ))}
        </div>
      </fieldset>
      {/* A new key clears the conversation when the business changes or the visitor starts over. */}
      <Conversation key={`${industry}-${session}`} industry={industry} provider={provider} onRestart={() => setSession((value) => value + 1)} />
    </div>
  );
}

function Conversation({ industry, provider, onRestart }: { industry: IndustryId; provider: ReceptionistProvider; onRestart: () => void }) {
  const [first] = useState(() => provider.start(industry));
  const [messages, setMessages] = useState<Message[]>([{ id: 0, from: "assistant", text: first.reply }]);
  const [chat, setChat] = useState<ChatState>(first.state);
  const [suggestions, setSuggestions] = useState(first.suggestions);
  const [draft, setDraft] = useState("");
  const [typing, setTyping] = useState(false);
  const log = useRef<HTMLDivElement>(null);
  const alive = useRef(true);
  const id = useId();
  const { business } = getIndustry(industry);

  useEffect(() => {
    alive.current = true;
    return () => { alive.current = false; };
  }, []);
  useEffect(() => {
    // Scrolls the conversation only, never the page.
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [messages, typing]);

  const add = (from: Message["from"], text: string) => setMessages((list) => [...list, { id: list.length, from, text }]);

  const send = async (raw: string) => {
    const text = raw.trim();
    if (!text || typing) return;
    if (/^start over$/i.test(text)) return onRestart();
    add("visitor", text);
    setDraft("");
    setTyping(true);
    try {
      const turn = await provider.reply(industry, chat, text);
      if (!alive.current) return;
      add("assistant", turn.reply);
      setChat(turn.state);
      setSuggestions(turn.suggestions);
    } catch {
      if (alive.current) add("assistant", "Sorry, something went wrong. Please try that again.");
    } finally {
      if (alive.current) setTyping(false);
    }
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    void send(draft);
  };

  return (
    <div className="grid lg:grid-cols-[1.7fr_1fr]">
      <div className="flex min-w-0 flex-col">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-line px-5 py-3.5">
          <p><span className="font-medium">{business}</span> <span className="text-muted">(fictional)</span></p>
          {provider.simulated && <DemoLabel>Simulation, not a live phone line</DemoLabel>}
        </div>

        <div ref={log} role="log" aria-label="Simulated conversation" tabIndex={0} className="flex h-80 flex-col sm:h-96 gap-3 overflow-y-auto overscroll-contain p-5 -outline-offset-2">
          {messages.map((message) => (
            <m.div
              key={message.id}
              initial={message.id === 0 ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className={cn("max-w-[85%] rounded-md px-4 py-3 leading-relaxed [overflow-wrap:anywhere]", message.from === "visitor" ? "self-end bg-accent text-ink" : "self-start bg-line")}
            >
              <span className="sr-only">{message.from === "visitor" ? "You: " : "Receptionist: "}</span>
              {message.text}
            </m.div>
          ))}
          {typing && (
            <div className="flex gap-1.5 self-start rounded-md bg-line px-4 py-4.5" aria-hidden="true">
              {[0, 1, 2].map((dot) => <span key={dot} className="size-1.5 animate-pulse rounded-full bg-muted" style={{ animationDelay: `${dot * 160}ms` }} />)}
            </div>
          )}
        </div>

        <div className="border-t border-line p-5">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Suggested replies">
            {suggestions.map((suggestion) => (
              <button key={suggestion} type="button" aria-disabled={typing} onClick={() => void send(suggestion)} className="min-h-11 rounded-sm border border-line-strong px-3.5 text-left text-[0.9375rem] transition-colors hover:border-text hover:bg-raised">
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
          {provider.simulated && <p className="mt-3 text-[0.9375rem] text-muted">Scripted, and runs only in your browser. No calls are made, nothing is booked and nothing is saved.</p>}
        </div>
      </div>
      <OwnerView captured={chat.captured} />
    </div>
  );
}

const fields: { key: "need" | "name" | "contact" | "preferredTime"; label: string }[] = [
  { key: "need", label: "Needs" },
  { key: "name", label: "Name" },
  { key: "contact", label: "Phone or email" },
  { key: "preferredTime", label: "Requested time" },
];

function OwnerView({ captured }: { captured: Captured }) {
  const summary = summarize(captured);
  return (
    <aside aria-label="What the business owner receives" className="border-t border-line bg-ink p-5 sm:p-7 lg:border-t-0 lg:border-l">
      <h3 className="text-lg font-medium">What the owner receives</h3>
      <p className="mt-1 text-muted">Fills in as you chat.</p>
      <dl className="mt-5">
        {fields.map(({ key, label }) => (
          <div key={key} className="border-b border-line py-3">
            <dt className="text-[0.9375rem] text-muted">{label}</dt>
            <dd className="mt-0.5 min-h-6 [overflow-wrap:anywhere]">{captured[key] || <span className="text-muted">Not yet given</span>}</dd>
          </div>
        ))}
      </dl>
      <div role="status" className="mt-5 lg:min-h-28">
        {summary ? (
          <m.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} className="rounded-md bg-accent p-4 text-ink">
            <p className="font-medium">Lead summary</p>
            <p className="mt-1 leading-relaxed [overflow-wrap:anywhere]">{summary}</p>
          </m.div>
        ) : captured.urgent ? <p className="font-medium text-danger">Marked urgent</p> : null}
      </div>
    </aside>
  );
}
