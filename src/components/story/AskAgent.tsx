"use client";

import { useState } from "react";
import { ArrowUp } from "lucide-react";
import { answer, sampleJobPost, suggestions, type Answer } from "./agent";

const chip =
  "rounded-full border-2 border-[#1c1530]/20 px-3.5 py-1.5 text-left text-sm font-medium transition-colors hover:border-[#1c1530] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1c1530]";

export default function AskAgent({ onAnswer }: { onAnswer: (layers: number[]) => void }) {
  const [draft, setDraft] = useState("");
  const [reply, setReply] = useState<(Answer & { question: string }) | null>(null);

  const ask = (question: string) => {
    if (!question.trim()) return;
    const result = answer(question);
    setReply({ ...result, question: question.trim() });
    setDraft("");
    onAnswer(result.layers);
  };

  return (
    <div className="max-w-xl">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          ask(draft);
        }}
        className="flex items-end gap-2 rounded-3xl bg-white p-2 pl-5 focus-within:outline-3 focus-within:outline-[#1c1530]"
      >
        <label htmlFor="ask" className="sr-only">
          Ask about my work, or paste a job post
        </label>
        <textarea
          id="ask"
          rows={draft.length > 60 ? 4 : 1}
          maxLength={4000}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
              e.preventDefault();
              ask(draft);
            }
          }}
          placeholder="Ask, or paste a job post"
          className="min-w-0 flex-1 resize-none bg-transparent py-2.5 text-base outline-none placeholder:text-[#1c1530]/60"
        />
        <button
          type="submit"
          aria-label="Ask"
          className="grid size-11 shrink-0 place-items-center rounded-full bg-[#1c1530] text-white transition-transform active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1c1530]"
        >
          <ArrowUp className="size-5" />
        </button>
      </form>

      <div aria-live="polite">
        {reply && (
          <div key={reply.question} className="mt-5 animate-in fade-in slide-in-from-bottom-2 duration-300 motion-reduce:animate-none">
            <p className="line-clamp-2 text-sm font-semibold text-[#1c1530]/70">{reply.question}</p>
            <p className="mt-1.5 text-lg leading-relaxed text-pretty">{reply.text}</p>
            {reply.projects.length > 0 && (
              <p className="mt-2 text-sm">
                From: <span className="font-semibold">{reply.projects.join(", ")}</span>
              </p>
            )}
          </div>
        )}
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {suggestions
          .filter((s) => s !== reply?.question)
          .map((s) => (
            <button key={s} type="button" className={chip} onClick={() => ask(s)}>
              {s}
            </button>
          ))}
        <button type="button" className={chip} onClick={() => ask(sampleJobPost)}>
          Try a sample job post
        </button>
      </div>
      <p className="mt-4 text-sm text-[#1c1530]/70">Prepared answers from my resume. Live AI is not connected yet.</p>
    </div>
  );
}
