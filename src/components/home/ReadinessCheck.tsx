import {
  ArrowLeft,
  ArrowRight,
  AtSign,
  Circle,
  CircleCheck,
  CircleDashed,
  Download,
  FileText,
  Heart,
  Landmark,
  Printer,
  Repeat,
  RotateCcw,
  ShieldCheck,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { AnimatePresence, animate, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

import { RegisterButton } from "@/components/site/Actions";
import { Button } from "@/components/ui/button";
import { track } from "@/lib/analytics";
import {
  answerOptions,
  buildChecklist,
  calculateScore,
  checklistText,
  questions,
  resultFor,
} from "@/lib/readiness";
import type { Answer } from "@/lib/readiness";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/lib/use-reduced-motion";

const topicIcons: Record<string, LucideIcon> = {
  verzekeringen: ShieldCheck,
  financien: Landmark,
  documenten: FileText,
  vertrouwenspersonen: Users,
  abonnementen: Repeat,
  accounts: AtSign,
  wensen: Heart,
};

const answerIcons: Record<Answer, LucideIcon> = { ja: CircleCheck, gedeeltelijk: CircleDashed, nee: Circle };

const statusLabel: Record<Answer, string> = {
  ja: "geregeld",
  gedeeltelijk: "gedeeltelijk geregeld",
  nee: "nog niet geregeld",
};

function StatusDot({ answer, current }: { answer: Answer | undefined; current: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "size-3.5 shrink-0 rounded-full border-2 transition-colors duration-300",
        answer === "ja" && "border-gold bg-gold",
        answer === "gedeeltelijk" && "border-gold bg-linear-to-r from-gold from-50% to-transparent to-50%",
        answer === "nee" && "border-ivory/60",
        answer === undefined && (current ? "border-gold" : "border-ivory/25"),
      )}
    />
  );
}

function ScoreRing({ score }: { score: number }) {
  const reduce = useReducedMotion();
  const r = 54;
  const c = 2 * Math.PI * r;
  const offset = c * (1 - score / 100);
  const [shown, setShown] = useState(reduce ? score : 0);
  useEffect(() => {
    if (reduce) {
      setShown(score);
      return;
    }
    const controls = animate(0, score, {
      duration: 1.3,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setShown(Math.round(v)),
    });
    return () => controls.stop();
  }, [score, reduce]);
  return (
    <div className="relative size-40 shrink-0 sm:size-44">
      <svg viewBox="0 0 128 128" className="size-full -rotate-90" aria-hidden="true">
        <circle cx="64" cy="64" r={r} fill="none" strokeWidth="8" className="stroke-sage" />
        <motion.circle
          cx="64"
          cy="64"
          r={r}
          fill="none"
          strokeWidth="8"
          strokeLinecap="round"
          className="stroke-forest"
          strokeDasharray={c}
          initial={{ strokeDashoffset: reduce ? offset : c }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span aria-hidden="true" className="font-serif text-6xl leading-none tabular-nums text-forest">{shown}</span>
        <span className="sr-only">{score}</span>
        <span className="text-sm text-muted-foreground">van de 100</span>
      </div>
    </div>
  );
}

/**
 * "Hoe goed heb jij alles geregeld?" One question at a time, with a topic overview that fills in
 * as you go. Answers live only in this component's state: nothing is stored, and only "started"
 * and "completed" are ever reported to analytics.
 */
export function ReadinessCheck() {
  // One answer per question, in order. `index` is the question on screen; after going back it is
  // lower than the number of answers, which is what makes "Volgende vraag" available.
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const interacted = useRef(false);
  const startTracked = useRef(false);

  const done = index >= questions.length;
  const current = questions[index];
  const given = answers[index];

  // Moves focus to each new question (and the result) as it appears, for keyboard and
  // screen-reader users. Runs on mount of the heading, so it works with the exit animation.
  const focusHeading = useCallback((el: HTMLHeadingElement | null) => {
    if (el && interacted.current) el.focus({ preventScroll: true });
  }, []);

  const answer = useCallback(
    (value: Answer) => {
      if (index >= questions.length) return;
      interacted.current = true;
      if (!startTracked.current) {
        startTracked.current = true;
        track("quiz_start");
      }
      setAnswers((prev) => {
        const next = prev.slice(0, questions.length);
        next[index] = value;
        return next;
      });
      setIndex(index + 1);
      if (index + 1 === questions.length) track("quiz_complete");
    },
    [index],
  );

  const back = () => {
    interacted.current = true;
    setIndex((i) => Math.max(0, i - 1));
  };
  const forward = () => {
    interacted.current = true;
    setIndex((i) => i + 1);
  };

  const restart = () => {
    setAnswers([]);
    setIndex(0);
    interacted.current = true;
  };

  // Keys 1, 2 and 3 pick an answer, but only while focus is inside the check: the first question is
  // on screen from the start, so a key pressed elsewhere on the page must never answer it.
  useEffect(() => {
    if (done) return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      const el = document.activeElement;
      if (!rootRef.current?.contains(el)) return;
      const option = answerOptions[Number(e.key) - 1];
      if (option) answer(option.value);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [done, answer]);

  // The checklist is made on the visitor's own device: printing and saving send nothing anywhere.
  const printChecklist = () => {
    const cleanup = () => document.body.classList.remove("printing-checklist");
    document.body.classList.add("printing-checklist");
    window.addEventListener("afterprint", cleanup, { once: true });
    window.print();
  };

  const downloadChecklist = () => {
    const url = URL.createObjectURL(new Blob([checklistText(answers)], { type: "text/plain;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "naesten-checklist.txt";
    link.click();
    URL.revokeObjectURL(url);
  };

  const score = calculateScore(answers);
  const result = resultFor(score);
  const checklist = buildChecklist(answers);
  const TopicIcon = current ? (topicIcons[current.id] ?? FileText) : FileText;
  const progress = Math.round((Math.min(index, questions.length) / questions.length) * 100);

  return (
    <div className="grid gap-12 lg:grid-cols-[0.42fr_0.58fr] lg:gap-20" ref={rootRef}>
      <div>
        <p className="eyebrow text-gold">Doe de check</p>
        <h2 className="display-lg mt-3 text-ivory">
          Hoe goed heb jij alles <span className="serif-accent text-gold">geregeld?</span>
        </h2>
        <p className="mt-5 max-w-md text-lg text-ivory/80">
          Zeven korte vragen, geen account nodig. Kies bij elke vraag het antwoord dat het beste past: je
          weet daarna waar je kunt beginnen.
        </p>

        <ol className="mt-10 hidden border-t border-ivory/15 lg:block" aria-label="Onderwerpen van de check">
          {questions.map((q, i) => {
            const a = answers[i];
            const isCurrent = !done && i === index;
            return (
              <li
                key={q.id}
                aria-current={isCurrent ? "step" : undefined}
                className={cn(
                  "flex items-center gap-4 border-b border-ivory/15 py-3.5 transition-colors",
                  isCurrent ? "text-ivory" : a ? "text-ivory/85" : "text-ivory/70",
                )}
              >
                <StatusDot answer={a} current={isCurrent} />
                <span className={cn("font-display font-semibold", isCurrent && "text-gold")}>{q.topic}</span>
                {a ? <span className="sr-only">: {statusLabel[a]}</span> : null}
              </li>
            );
          })}
        </ol>
      </div>

      <div className="min-w-0">
        <div className="flex flex-col rounded-xl bg-ivory p-6 text-foreground shadow-lift sm:p-10 lg:min-h-[35rem]">
        {!done && current ? (
          <div className="flex flex-1 flex-col">
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
              <p className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-gold-deep">
                Vraag {index + 1} van {questions.length}
              </p>
              <span className="inline-flex items-center gap-2 rounded-full bg-sage px-3.5 py-1.5 text-sm font-semibold text-forest">
                <TopicIcon aria-hidden="true" strokeWidth={1.75} className="size-4" />
                {current.topic}
              </span>
            </div>
            <div
              role="progressbar"
              aria-label="Voortgang van de check"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={progress}
              className="mt-5 flex gap-1.5"
            >
              {questions.map((q, i) => (
                <span
                  key={q.id}
                  className={cn(
                    "h-1.5 flex-1 rounded-full transition-colors duration-500",
                    i < index ? "bg-forest" : i === index ? "bg-gold-deep" : "bg-forest/15",
                  )}
                />
              ))}
            </div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.id}
                className="flex flex-1 flex-col"
                initial={reduce ? false : { opacity: 0, x: 28 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, x: -20 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <h3
                  ref={focusHeading}
                  tabIndex={-1}
                  className="mt-9 font-serif text-[2rem] leading-[1.08] text-forest outline-hidden sm:text-[2.75rem]"
                >
                  {current.question}
                </h3>
                <div className="mt-8 grid gap-3" role="group" aria-label="Kies een antwoord">
                  {answerOptions.map((opt, i) => {
                    const Icon = answerIcons[opt.value];
                    const chosen = given === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        aria-pressed={chosen}
                        onClick={() => answer(opt.value)}
                        className={cn(
                          "group flex min-h-[4.25rem] cursor-pointer items-center gap-4 rounded-lg border px-5 py-4 text-left font-display text-lg font-semibold transition-[background-color,border-color,color,translate] duration-200 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0",
                          chosen
                            ? "border-forest bg-forest text-ivory"
                            : "border-forest/20 bg-card text-forest hover:border-forest hover:bg-sage",
                        )}
                      >
                        <Icon
                          aria-hidden="true"
                          strokeWidth={1.5}
                          className={cn("size-6 shrink-0", chosen ? "text-gold" : "text-forest-soft")}
                        />
                        <span className="flex-1">{opt.label}</span>
                        <kbd
                          aria-hidden="true"
                          className={cn(
                            "hidden size-8 items-center justify-center rounded-md border font-sans text-sm font-medium md:flex",
                            chosen ? "border-ivory/35 text-ivory/85" : "border-forest/20 text-muted-foreground",
                          )}
                        >
                          {i + 1}
                        </kbd>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            </AnimatePresence>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-forest/15 pt-5">
              <Button variant="soft" size="md" onClick={back} disabled={index === 0}>
                <ArrowLeft aria-hidden="true" />
                Vorige
              </Button>
              <Button variant="hero" size="md" onClick={forward} disabled={given === undefined}>
                {index + 1 === questions.length ? "Bekijk je resultaat" : "Volgende"}
                <ArrowRight aria-hidden="true" />
              </Button>
            </div>
          </div>
        ) : null}

        {done ? (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex flex-col items-center gap-7 text-center sm:flex-row sm:text-left">
              <ScoreRing score={score} />
              <div>
                <p className="eyebrow text-gold-deep">Jouw overzicht</p>
                <h3 ref={focusHeading} tabIndex={-1} className="mt-2 text-3xl font-semibold text-forest outline-hidden">
                  {result.title}
                </h3>
                <p className="mt-3 text-muted-foreground">{result.text}</p>
              </div>
            </div>

            <ul className="mt-8 flex flex-wrap gap-2 lg:hidden" aria-label="Jouw antwoorden per onderwerp">
              {questions.map((q, i) => {
                const a = answers[i];
                return (
                  <li
                    key={q.id}
                    className={cn(
                      "rounded-full border px-3 py-1.5 text-sm font-medium",
                      a === "ja" && "border-forest bg-forest text-ivory",
                      a === "gedeeltelijk" && "border-gold bg-gold/40 text-charcoal",
                      a === "nee" && "border-border text-muted-foreground",
                    )}
                  >
                    {q.topic}
                    {a ? <span className="sr-only">: {statusLabel[a]}</span> : null}
                  </li>
                );
              })}
            </ul>

            <div className="print-area mt-8 border-t border-border pt-8">
              <h4 className="text-lg font-semibold text-forest">Jouw persoonlijke checklist</h4>
              {checklist.length > 0 ? (
                <ul className="mt-4 divide-y divide-border border-y border-border">
                  {checklist.map((item) => (
                    <li key={item.topic} className="grid grid-cols-[1.5rem_minmax(0,1fr)] gap-x-3 py-3.5">
                      <span aria-hidden="true" className="mt-1 size-5 rounded-sm border-2 border-forest/40" />
                      <div>
                        <p className="font-semibold text-foreground">
                          {item.topic}
                          <span className="ml-2 text-sm font-normal text-muted-foreground">{statusLabel[item.status]}</span>
                        </p>
                        <p className="text-[0.95rem] text-muted-foreground">{item.action}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-muted-foreground">
                  Je hebt overal "Ja, geregeld" geantwoord. Loop je overzicht af en toe na, zodat het
                  actueel blijft.
                </p>
              )}
            </div>
            {checklist.length > 0 ? (
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <Button variant="soft" size="md" onClick={printChecklist}>
                  <Printer aria-hidden="true" />
                  Print checklist
                </Button>
                <Button variant="soft" size="md" onClick={downloadChecklist}>
                  <Download aria-hidden="true" />
                  Download checklist
                </Button>
                <p className="basis-full text-sm text-muted-foreground">
                  De checklist wordt op je eigen apparaat gemaakt. Er wordt niets verstuurd.
                </p>
              </div>
            ) : null}

            <div className="mt-8 border-t border-border pt-8">
              <h4 className="text-lg font-semibold text-forest">Aanbevolen vervolgstappen</h4>
              <ol className="mt-4 list-decimal space-y-2 pl-5 text-foreground/90 marker:font-semibold marker:text-gold-deep">
                <li>Kies één onderdeel van je checklist en leg dat deze week vast.</li>
                <li>Bespreek met iemand die je vertrouwt wat je hebt geregeld.</li>
                <li>Bewaar alles op één plek, zodat het vindbaar blijft.</li>
              </ol>
              <div className="mt-6 flex flex-wrap gap-3">
                <RegisterButton location="quiz-result" size="md" />
                <Button variant="soft" size="md" onClick={restart}>
                  <RotateCcw aria-hidden="true" />
                  Opnieuw doen
                </Button>
              </div>
            </div>
          </motion.div>
        ) : null}
        </div>

        <p className="mt-6 text-sm text-ivory/75">
          Deze check is een informeel hulpmiddel om je te helpen plannen. Het is geen juridisch of
          financieel advies. Je antwoorden worden niet opgeslagen of verstuurd.
        </p>
      </div>
    </div>
  );
}
