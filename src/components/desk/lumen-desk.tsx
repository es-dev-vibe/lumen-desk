import { useEffect, useRef, useState } from "react";
import * as Tabs from "@radix-ui/react-tabs";
import {
  ArrowLeft,
  Check,
  Clock3,
  FileText,
  LoaderCircle,
  Plus,
  RefreshCw,
  Send,
  Sparkles,
  Zap,
} from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import {
  INITIAL_STATS,
  INCOMING,
  TICKETS,
  avatarTone,
  cloneTicket,
  formatAvg,
  formatSaved,
  initials,
  sourcesLabel,
} from "@/components/desk/data";
import type {
  AgentStep,
  DeskStats,
  ReadyStatus,
  SourceDoc,
  Ticket,
  TicketStatus,
} from "@/components/desk/types";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const press =
  "transition-transform duration-150 ease-out active:not-disabled:scale-[0.96]";

const STATUS: Record<TicketStatus, { label: string; className: string }> = {
  processing: {
    label: "Агент работает",
    className: "border-emerald/30 bg-emerald/10 text-emerald",
  },
  "ai-ready": {
    label: "AI готов ответить",
    className: "border-emerald/30 bg-emerald/10 text-emerald",
  },
  "needs-review": {
    label: "Требует проверки человека",
    className: "border-violet/30 bg-violet/10 text-violet",
  },
  closed: {
    label: "Закрыто AI",
    className: "border-border bg-bg text-muted",
  },
};

const PIPELINE = [
  { title: "Поиск по базе знаний", tool: "kb.search" },
  { title: "Проверка статуса подписки", tool: "billing.getSubscription" },
  { title: "Генерация черновика", tool: "grok.draft" },
] as const;

type SideTab = "sources" | "customer";

export function LumenDesk() {
  const [tickets, setTickets] = useState<Ticket[]>(TICKETS);
  const [selectedId, setSelectedId] = useState(TICKETS[0]?.id ?? "");
  const [sideTab, setSideTab] = useState<SideTab>("sources");
  const [articleId, setArticleId] = useState<string | null>(null);
  const [composer, setComposer] = useState("");
  const [editing, setEditing] = useState(false);
  const [regen, setRegen] = useState(false);
  const [stats, setStats] = useState<DeskStats>(INITIAL_STATS);
  const [bonus, setBonus] = useState<number | null>(null);
  const [live, setLive] = useState("Очередь загружена");
  const seq = useRef(0);
  const timers = useRef<number[]>([]);
  const regenTimer = useRef<number | null>(null);
  const areaRef = useRef<HTMLTextAreaElement>(null);
  const threadRef = useRef<HTMLDivElement>(null);

  const selected = tickets.find((ticket) => ticket.id === selectedId) ?? tickets[0];

  useEffect(() => {
    const timersRef = timers;
    const regenRef = regenTimer;
    return () => {
      timersRef.current.forEach((handle) => window.clearTimeout(handle));
      if (regenRef.current) window.clearTimeout(regenRef.current);
    };
  }, []);

  useEffect(() => {
    const node = threadRef.current;
    if (!node) return;
    node.scrollTop = node.scrollHeight;
  }, [selected?.id, selected?.messages.length, selected?.agentStep, regen, editing]);

  function remember(handle: number) {
    timers.current.push(handle);
  }

  function selectTicket(id: string) {
    setSelectedId(id);
    setComposer("");
    setEditing(false);
    setArticleId(null);
    setRegen(false);
    if (regenTimer.current) window.clearTimeout(regenTimer.current);
  }

  function armAgent(id: string) {
    [1, 2, 3].forEach((step, index) => {
      const handle = window.setTimeout(() => {
        setTickets((prev) =>
          prev.map((ticket) =>
            ticket.id === id
              ? {
                  ...ticket,
                  agentStep: step as AgentStep,
                  status: step === 3 ? ticket.readyStatus : "processing",
                }
              : ticket,
          ),
        );
        if (step === 3) setLive("Grok подготовил черновик по базе знаний");
      }, 800 * (index + 1));
      remember(handle);
    });
  }

  function simulate() {
    seq.current += 1;
    const template = INCOMING[(seq.current - 1) % INCOMING.length];
    if (!template) return;
    const ticket = cloneTicket(template, seq.current);
    setTickets((prev) => [ticket, ...prev]);
    setSelectedId(ticket.id);
    setComposer("");
    setEditing(false);
    setArticleId(null);
    setSideTab("sources");
    setRegen(false);
    setLive(`Новый тикет: ${ticket.subject}. Агент ищет по базе.`);
    armAgent(ticket.id);
  }

  function publish(text: string, fromGrok: boolean, saved: number, fast: boolean) {
    if (!selected) return;
    const trimmed = text.trim();
    if (!trimmed || selected.status === "processing" || regen) return;
    const wasOpen = selected.status !== "closed";
    const message = {
      id: `out-${selected.id}-${selected.messages.length}`,
      role: "agent" as const,
      author: fromGrok ? "Grok Agent" : "Вы",
      text: trimmed,
      time: "сейчас",
      fromGrok,
    };
    setTickets((prev) =>
      prev.map((ticket) =>
        ticket.id === selected.id
          ? {
              ...ticket,
              status: "closed" as const,
              readyStatus: "closed" as ReadyStatus,
              messages: [...ticket.messages, message],
            }
          : ticket,
      ),
    );
    setComposer("");
    setEditing(false);
    if (wasOpen) {
      setStats((prev) => ({
        aiClosed: prev.aiClosed + (fromGrok ? 1 : 0),
        resolved: prev.resolved + 1,
        savedMin: prev.savedMin + saved,
        avg: fast ? (prev.avg * 9 + 2) / 10 : prev.avg,
      }));
      setBonus(saved);
      const hide = window.setTimeout(() => setBonus(null), 2200);
      remember(hide);
      setLive(
        fromGrok
          ? `Ответ отправлен. Тикет закрыт. Сэкономлено ${saved} мин.`
          : "Ответ оператора отправлен, тикет закрыт.",
      );
    } else {
      setLive("Дополнение отправлено в закрытый тикет.");
    }
  }

  function sendAsIs() {
    if (!selected) return;
    const draft = selected.drafts[selected.draftIndex] ?? selected.drafts[0] ?? "";
    publish(draft, true, 6, true);
  }

  function beginEdit() {
    if (!selected) return;
    const draft = selected.drafts[selected.draftIndex] ?? "";
    setComposer(draft);
    setEditing(true);
    window.requestAnimationFrame(() => areaRef.current?.focus());
  }

  function regenerate() {
    if (!selected || regen || selected.status === "processing" || selected.status === "closed") {
      return;
    }
    setRegen(true);
    setLive("Grok анализирует контекст...");
    if (regenTimer.current) window.clearTimeout(regenTimer.current);
    regenTimer.current = window.setTimeout(() => {
      setTickets((prev) =>
        prev.map((ticket) =>
          ticket.id === selected.id
            ? { ...ticket, draftIndex: (ticket.draftIndex + 1) % ticket.drafts.length }
            : ticket,
        ),
      );
      setRegen(false);
      setLive("Готова другая формулировка черновика");
    }, 1100);
  }

  function sendComposer() {
    if (!selected) return;
    const fromDraft = editing;
    publish(composer, fromDraft, fromDraft ? 4 : 1, false);
  }

  function openArticle(id: string | null) {
    setSideTab("sources");
    setArticleId(id);
  }

  const openCount = tickets.filter((ticket) => ticket.status !== "closed").length;
  const pct = Math.round((stats.aiClosed / stats.resolved) * 100);
  const article = selected?.sources.find((source) => source.id === articleId) ?? null;
  const draft = selected
    ? (selected.drafts[selected.draftIndex] ?? selected.drafts[0] ?? "")
    : "";
  const showDraft = Boolean(
    selected && selected.agentStep >= 3 && selected.status !== "closed" && selected.status !== "processing",
  );

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-bg text-fg">
      <div className="sr-only" aria-live="polite">
        {live}
      </div>
      <header className="shrink-0 border-b border-border bg-surface">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 px-3 py-2 lg:px-4">
          <div className="flex items-center gap-2.5">
            <Mark />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-sm font-semibold tracking-tight">Lumen Desk</p>
                <span className="inline-flex items-center gap-1 rounded-full border border-border bg-bg px-2 py-0.5 text-xs text-muted">
                  <Zap className="size-3 text-emerald" aria-hidden="true" />
                  Powered by Grok
                </span>
              </div>
              <p className="text-xs text-faint">Поддержка Nimbus</p>
            </div>
          </div>
          <div className="flex w-full flex-wrap items-center gap-2 lg:ml-auto lg:w-auto">
            <Stat label="Закрыто AI" value={`${pct}%`} />
            <Stat label="Среднее время ответа" value={formatAvg(stats.avg)} />
            <Stat
              label="Сэкономлено"
              value={formatSaved(stats.savedMin)}
              hint={bonus ? `+${bonus} мин` : undefined}
            />
            <button
              type="button"
              data-testid="simulate"
              onClick={simulate}
              className={cn(
                press,
                "inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-fg px-3 text-sm font-medium text-bg sm:w-auto",
              )}
            >
              <Plus className="size-4" aria-hidden="true" />
              Симулировать новый тикет
            </button>
          </div>
        </div>
      </header>

      <div className="desk-frame">
      <div className="desk-shell">
        <aside className="flex min-h-0 min-w-0 flex-col overflow-hidden border-r border-border bg-surface">
          <div className="flex items-center justify-between gap-2 border-b border-border px-3 py-2">
            <h1 className="text-sm font-semibold">Входящие</h1>
            <span className="font-mono text-xs text-faint tabular-nums">{openCount}</span>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto">
            <ul>
              {tickets.map((ticket) => {
                const active = ticket.id === selected?.id;
                const meta = STATUS[ticket.status];
                return (
                  <li key={ticket.id}>
                    <button
                      type="button"
                      data-testid={`ticket-${ticket.id}`}
                      onClick={() => selectTicket(ticket.id)}
                      className={cn(
                        "flex w-full flex-col gap-1.5 border-b border-border px-3 py-3 text-left",
                        active ? "bg-raised" : "hover:bg-raised/70",
                      )}
                    >
                      <span className="flex items-start justify-between gap-2">
                        <span
                          className={cn(
                            "line-clamp-2 text-sm font-medium text-balance",
                            active ? "text-fg" : "text-fg/90",
                          )}
                        >
                          {ticket.subject}
                        </span>
                        <span className="shrink-0 text-xs text-faint tabular-nums">
                          {ticket.createdLabel}
                        </span>
                      </span>
                      <span className="text-xs text-muted">
                        {ticket.customer.name} · {ticket.channel}
                      </span>
                      <span
                        className={cn(
                          "inline-flex w-fit items-center gap-1.5 rounded-full border px-2 py-0.5 text-xs",
                          meta.className,
                        )}
                      >
                        {ticket.status === "processing" ? (
                          <LoaderCircle className="size-3 animate-spin" aria-hidden="true" />
                        ) : null}
                        {meta.label}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </aside>

        <section className="flex min-h-0 min-w-0 flex-col overflow-hidden">
          {selected ? (
            <>
              <div className="flex shrink-0 items-center gap-3 border-b border-border bg-surface px-3 py-1.5">
                <h2 className="min-w-0 truncate text-sm font-semibold">{selected.subject}</h2>
                <p className="min-w-0 truncate text-xs text-muted">
                  {selected.customer.name} · {selected.customer.company}
                </p>
                <StatusPill status={selected.status} />
              </div>

              <div
                ref={threadRef}
                className="min-h-[420px] flex-1 overflow-y-auto bg-bg px-4 py-3 lg:px-5"
              >
                <div className="flex flex-col gap-2.5">
                  {selected.messages.map((message) => (
                    <article
                      key={message.id}
                      className={cn(
                        "rounded-lg border px-3 py-2.5",
                        message.role === "agent"
                          ? "border-border bg-surface"
                          : "border-transparent bg-transparent",
                      )}
                    >
                      <header className="mb-1 flex items-center justify-between gap-3">
                        <p className="flex items-center gap-1.5 text-xs font-medium text-muted">
                          <Avatar name={message.role === "agent" ? "Grok" : message.author} small />
                          {message.author}
                          {message.fromGrok ? (
                            <span className="inline-flex items-center gap-1 text-emerald">
                              <Zap className="size-3" aria-hidden="true" />
                              черновик Grok
                            </span>
                          ) : null}
                        </p>
                        <time className="text-xs text-faint tabular-nums">{message.time}</time>
                      </header>
                      <p className="text-sm leading-relaxed whitespace-pre-wrap text-pretty text-fg">{message.text}</p>
                    </article>
                  ))}

                  {selected.status === "processing" || selected.agentStep < 3 ? (
                    <Pipeline step={selected.agentStep} />
                  ) : null}

                  {showDraft ? (
                    <section className="relative overflow-hidden rounded-lg border border-violet/40 bg-surface">
                      <div className="absolute inset-y-0 left-0 w-0.5 bg-emerald" aria-hidden="true" />
                      <div className="px-3 py-2 pl-3.5">
                        <header className="mb-1 flex flex-wrap items-center gap-2">
                          <Sparkles className="size-4 text-emerald" aria-hidden="true" />
                          <p className="text-sm font-medium">Сгенерировано Grok Agent</p>
                          <span className="text-xs text-faint">
                            вариант {selected.draftIndex + 1} из {selected.drafts.length}
                          </span>
                        </header>
                        {selected.status === "needs-review" ? (
                          <p className="mb-1.5 rounded-md border border-violet/30 bg-violet/10 px-2 py-1 text-xs text-violet">
                            Эскалация: в базе есть условие, которое агент не меняет сам. Проверьте черновик.
                          </p>
                        ) : null}
                        {regen ? (
                          <div className="py-2">
                            <p className="mb-2 text-sm text-fg">Grok анализирует контекст...</p>
                            <div className="agent-bar h-1 rounded-full" />
                          </div>
                        ) : (
                          <p className="text-sm whitespace-pre-wrap text-pretty leading-relaxed">{draft}</p>
                        )}
                        <button
                          type="button"
                          onClick={() => openArticle(null)}
                          className="mt-2 text-xs text-emerald underline-offset-2 hover:underline"
                        >
                          {sourcesLabel(selected.sources.length)} · строго по базе знаний
                        </button>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          <button
                            type="button"
                            data-testid="send-as-is"
                            disabled={regen}
                            onClick={sendAsIs}
                            className={cn(
                              press,
                              "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-emerald px-2.5 text-sm font-medium text-bg disabled:opacity-40 lg:min-h-9",
                            )}
                          >
                            <Send className="size-4" aria-hidden="true" />
                            Отправить как есть
                          </button>
                          <button
                            type="button"
                            data-testid="edit-draft"
                            disabled={regen}
                            onClick={beginEdit}
                            className={cn(
                              press,
                              "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-border bg-raised px-2.5 text-sm text-fg disabled:opacity-40 lg:min-h-9",
                            )}
                          >
                            Редактировать
                          </button>
                          <button
                            type="button"
                            data-testid="regenerate"
                            disabled={regen}
                            onClick={regenerate}
                            className={cn(
                              press,
                              "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-2.5 text-sm text-muted hover:bg-raised hover:text-fg disabled:opacity-40 lg:min-h-9",
                            )}
                          >
                            <RefreshCw className={cn("size-4", regen && "animate-spin")} aria-hidden="true" />
                            Перегенерировать
                          </button>
                        </div>
                      </div>
                    </section>
                  ) : null}

                  {selected.status === "closed" && selected.agentStep >= 3 ? (
                    <p className="rounded-lg border border-border bg-surface px-3 py-2 text-xs text-muted">
                      Закрыто AI. Ответ уже в переписке. Новое сообщение уйдёт как дополнение и статистику не меняет.
                    </p>
                  ) : null}
                </div>
              </div>

              <form
                className="flex shrink-0 items-center gap-2 border-t border-border bg-surface px-3 py-1.5"
                onSubmit={(event) => {
                  event.preventDefault();
                  sendComposer();
                }}
              >
                <label className="sr-only" htmlFor="composer">
                  Ответ клиенту
                </label>
                <textarea
                  id="composer"
                  ref={areaRef}
                  data-testid="composer"
                  rows={2}
                  value={composer}
                  disabled={selected.status === "processing"}
                  onChange={(event) => setComposer(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
                      event.preventDefault();
                      sendComposer();
                    }
                  }}
                  placeholder={
                    editing
                      ? "Черновик в поле — поправьте строку"
                      : selected.status === "processing"
                        ? "Агент ещё собирает черновик…"
                        : "Ответ клиенту"
                  }
                  className="h-12 max-h-15 min-h-12 w-full flex-1 resize-none rounded-lg border border-border bg-bg px-3 py-1 text-sm leading-5 text-fg outline-none placeholder:text-faint focus:border-emerald/70 disabled:opacity-50"
                />
                <button
                  type="submit"
                  data-testid="send-composer"
                  disabled={!composer.trim() || selected.status === "processing" || regen}
                  className={cn(
                    press,
                    "inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-lg border border-border px-3 text-sm font-medium text-fg disabled:opacity-40",
                  )}
                >
                  <Send className="size-4" aria-hidden="true" />
                  {editing ? "Отправить правку" : "Отправить"}
                </button>
              </form>
            </>
          ) : null}
        </section>

        <aside className="flex min-h-0 min-w-0 flex-col overflow-hidden border-l border-border bg-surface">
          {selected ? (
            <Tabs.Root
              value={sideTab}
              onValueChange={(value) => {
                setSideTab(value as SideTab);
                setArticleId(null);
              }}
              className="flex min-h-0 flex-1 flex-col"
            >
              <div className="flex items-center border-b border-border">
                <Tabs.List className="flex min-w-0 flex-1">
                  <Tabs.Trigger
                    value="sources"
                    className="min-h-11 flex-1 border-b-2 border-transparent text-sm text-muted data-[state=active]:border-emerald data-[state=active]:text-fg"
                  >
                    Источники (RAG)
                  </Tabs.Trigger>
                  <Tabs.Trigger
                    value="customer"
                    className="min-h-11 flex-1 border-b-2 border-transparent text-sm text-muted data-[state=active]:border-emerald data-[state=active]:text-fg"
                  >
                    Контекст клиента
                  </Tabs.Trigger>
                </Tabs.List>
              </div>
              <Tabs.Content value="sources" className="min-h-0 flex-1 overflow-y-auto outline-none">
                {article ? (
                  <Article
                    doc={article}
                    onBack={() => setArticleId(null)}
                  />
                ) : (
                  <div className="flex flex-col gap-3 px-3 py-3">
                    <p className="text-xs text-pretty text-faint">
                      Без выдуманных фактов — строго по базе знаний
                    </p>
                    {selected.agentStep < 1 ? (
                      <p className="flex items-center gap-2 text-sm text-muted">
                        <LoaderCircle className="size-4 animate-spin text-emerald" aria-hidden="true" />
                        Ищем фрагменты в базе знаний…
                      </p>
                    ) : (
                      selected.sources.map((source) => (
                        <article key={source.id} className="rounded-lg border border-border bg-bg p-3">
                          <h3 className="text-sm font-medium text-balance">{source.title}</h3>
                          <button
                            type="button"
                            data-testid={`source-${source.id}`}
                            onClick={() => openArticle(source.id)}
                            className="mt-1 inline-flex items-center gap-1 text-left font-mono text-xs text-emerald underline-offset-2 hover:underline"
                          >
                            <FileText className="size-3 shrink-0" aria-hidden="true" />
                            <span className="break-all">{source.path}</span>
                          </button>
                          <p className="mt-2 text-xs text-pretty text-muted">{source.excerpt}</p>
                        </article>
                      ))
                    )}
                  </div>
                )}
              </Tabs.Content>
              <Tabs.Content value="customer" className="min-h-0 flex-1 overflow-y-auto outline-none">
                <CustomerPane ticket={selected} />
              </Tabs.Content>
            </Tabs.Root>
          ) : null}
        </aside>
      </div>
      </div>
    </div>
  );
}

function Mark() {
  return (
    <svg viewBox="0 0 32 32" className="size-8 shrink-0" aria-hidden="true">
      <rect x="1" y="1" width="30" height="30" rx="8" className="fill-bg stroke-border" strokeWidth="1" />
      <path
        d="M8 21.5 16 8.5l8 13"
        className="stroke-emerald"
        fill="none"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <circle cx="16" cy="21.5" r="2.2" className="fill-violet" />
    </svg>
  );
}

function Stat({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <div className="min-w-0 rounded-lg border border-border bg-bg px-2 py-1">
      <p className="text-xs text-faint">
        {label}
        <span className="ml-1.5 font-medium text-fg tabular-nums">{value}</span>
        {hint ? <span className="ml-1.5 font-medium text-emerald">{hint}</span> : null}
      </p>
    </div>
  );
}

function StatusPill({ status }: { status: TicketStatus }) {
  const meta = STATUS[status];
  return (
    <span className={cn("inline-flex shrink-0 rounded-full border px-2 py-0.5 text-xs", meta.className)}>
      {meta.label}
    </span>
  );
}

function Avatar({ name, small }: { name: string; small?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full font-medium",
        small ? "size-5 text-xs" : "size-8 text-xs",
        avatarTone(name),
      )}
      aria-hidden="true"
    >
      {initials(name)}
    </span>
  );
}

function Pipeline({ step }: { step: AgentStep }) {
  return (
    <section className="rounded-lg border border-violet/40 bg-surface p-3" aria-label="Ход агента">
      <p className="mb-2 flex items-center gap-2 text-sm font-medium">
        <Sparkles className="size-4 text-violet" aria-hidden="true" />
        Grok Agent
      </p>
      <ol className="flex flex-col gap-2">
        {PIPELINE.map((item, index) => {
          const done = step > index;
          const active = step === index;
          return (
            <li
              key={item.tool}
              className={cn(
                "flex items-start gap-3 rounded-lg border px-3 py-2",
                active ? "border-emerald/40 bg-emerald/5" : "border-border",
              )}
            >
              <span className="mt-0.5">
                {done ? (
                  <Check className="size-4 text-emerald" aria-hidden="true" />
                ) : active ? (
                  <LoaderCircle className="size-4 animate-spin text-violet" aria-hidden="true" />
                ) : (
                  <span className="block size-4 rounded-full border border-border" />
                )}
              </span>
              <span>
                <span className="block text-sm">{item.title}</span>
                <span className="block font-mono text-xs text-faint">
                  {active && index === 2 ? "Grok анализирует контекст..." : item.tool}
                </span>
              </span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

function Article({ doc, onBack }: { doc: SourceDoc; onBack: () => void }) {
  return (
    <div className="px-3 py-3">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex min-h-11 items-center gap-1 text-sm text-muted"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Все источники
      </button>
      <h3 className="text-sm font-semibold text-balance">{doc.title}</h3>
      <p className="mt-1 font-mono text-xs break-all text-emerald">{doc.path}</p>
      <p className="mt-3 rounded-md border border-emerald/30 bg-emerald/10 px-2 py-2 text-xs text-pretty text-fg">
        {doc.excerpt}
      </p>
      <p className="mt-3 text-sm whitespace-pre-wrap text-pretty text-muted">{doc.body}</p>
    </div>
  );
}

function CustomerPane({ ticket }: { ticket: Ticket }) {
  const customer = ticket.customer;
  const step = ticket.agentStep;
  const tools = [
    {
      name: "crm.getAccount",
      done: true,
      ms: "42 мс",
      result: `${customer.accountId} · ${customer.company}`,
    },
    {
      name: "kb.search",
      done: step >= 1,
      ms: "88 мс",
      result: step >= 1 ? `${ticket.sources.length} фрагмента` : "выполняется…",
    },
    {
      name: "billing.getSubscription",
      done: step >= 2,
      ms: "61 мс",
      result: step >= 2 ? `${customer.plan} · ${customer.subscription}` : "ожидает",
    },
  ];
  const facts = [
    ["Тариф", customer.plan],
    ["Статус подписки", customer.subscription],
    ["Последний платёж", customer.lastPayment],
    ["Дата платежа", customer.lastPaymentAt],
    ["Аккаунт", customer.accountId],
  ] as const;

  return (
    <div className="flex flex-col gap-3 px-3 py-3">
      <div className="flex items-center gap-3">
        <Avatar name={customer.name} />
        <div className="min-w-0">
          <p className="truncate text-sm font-medium">{customer.name}</p>
          <p className="truncate text-xs text-muted">{customer.email}</p>
          <p className="truncate text-xs text-faint">{customer.company}</p>
        </div>
      </div>
      <dl className="grid grid-cols-1 gap-2">
        {facts.map(([label, value]) => (
          <div key={label} className="rounded-lg border border-border bg-bg px-2.5 py-2">
            <dt className="text-xs text-faint">{label}</dt>
            <dd
              className={cn(
                "text-sm font-medium",
                value === "Успешно" || value === "Активна" ? "text-emerald" : "",
                value === "Отклонён" || value === "Льготный период" || value === "Возврат запрошен"
                  ? "text-violet"
                  : "",
              )}
            >
              {step < 2 &&
              (label === "Тариф" ||
                label === "Статус подписки" ||
                label === "Последний платёж" ||
                label === "Дата платежа")
                ? "запрашиваем…"
                : value}
            </dd>
          </div>
        ))}
      </dl>
      <p className="text-xs text-pretty text-muted">{step >= 2 ? customer.note : "Карточка биллинга ещё грузится."}</p>
      <div>
        <p className="mb-2 flex items-center gap-1.5 text-xs font-medium text-muted">
          <Clock3 className="size-3" aria-hidden="true" />
          Инструменты агента
        </p>
        <ul className="flex flex-col gap-1.5">
          {tools.map((tool) => (
            <li key={tool.name} className="rounded-lg border border-border bg-bg px-2.5 py-2">
              <p className="flex items-center justify-between gap-2 font-mono text-xs">
                <span className="truncate">{tool.name}</span>
                {tool.done ? (
                  <span className="inline-flex items-center gap-1 text-emerald">
                    <Check className="size-3" aria-hidden="true" />
                    {tool.ms}
                  </span>
                ) : (
                  <LoaderCircle className="size-3 animate-spin text-violet" aria-hidden="true" />
                )}
              </p>
              <p className="mt-0.5 text-xs text-faint">{tool.result}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
