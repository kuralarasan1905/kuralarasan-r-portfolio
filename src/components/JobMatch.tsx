"use client";

import { useState } from "react";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { matchJobPost, sampleJobPost, type Match } from "./matchSkills";

export default function JobMatch() {
  const [text, setText] = useState("");
  const [match, setMatch] = useState<Match | null>(null);
  const check = (post: string) => {
    setText(post);
    setMatch(matchJobPost(post));
  };
  return (
    <div className="self-start rounded-lg bg-white p-6 sm:p-8">
      <h2 className="text-2xl">Check your job post</h2>
      <p className="mt-2 text-muted-foreground text-pretty">
        Paste the job post to see which of its skills are on my resume. It stays in your browser.
      </p>
      <form
        className="mt-5"
        onSubmit={(e) => {
          e.preventDefault();
          check(text);
        }}
      >
        <label htmlFor="job-post" className="font-medium">
          Job post
        </label>
        <Textarea
          id="job-post"
          required
          maxLength={8000}
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="mt-2 max-h-60 min-h-32 text-base"
        />
        <div className="mt-4 flex flex-wrap gap-3">
          <Button type="submit">Check the match</Button>
          <Button type="button" variant="ghost" onClick={() => check(sampleJobPost)}>
            Try a sample
          </Button>
        </div>
      </form>
      <div aria-live="polite">
        {match && (
          <dl className="mt-6 space-y-3 border-t border-border pt-5">
            {match.known.length + match.missing.length === 0 && <p>I found no skill names I recognise in that text.</p>}
            {match.known.length > 0 && (
              <div>
                <dt className="font-semibold text-primary">On my resume</dt>
                <dd>{match.known.join(", ")}</dd>
              </div>
            )}
            {match.missing.length > 0 && (
              <div>
                <dt className="font-semibold">Not on my resume</dt>
                <dd>{match.missing.join(", ")}</dd>
              </div>
            )}
          </dl>
        )}
      </div>
    </div>
  );
}
