# AI anecdotes writing guide

This timeline should feel handwritten and sound like me. AI can help organize and polish my thoughts, but it should not invent the site's voice or turn an anecdote into generic AI commentary.

## What each item should do

The title is the main source of information. It should tell the reader:

1. What happened.
2. How it was done, including which model, tool, or system was used.

Put the person or organization responsible in the description, not the title.

Use this basic shape:

> **[Concrete result] with [model, tool, or method]**

Example:

> **Counterexample to the Dinitz–Garg–Goemans conjecture with GPT-5.6 Pro**

Use the active voice and present tense. Prefer a specific, factual title over a clever or dramatic one. Use the canonical spelling of names, models, CVEs, and mathematical problems.

## Description

The description should identify the person or organization responsible, then state the relevant method or result. Do not repeat the title or write a generic summary of the source.

Descriptions are factual records, not attention hooks. Use simple, scientific, and precise language. Avoid hype, dramatic comparisons, rhetorical commentary, and details that are included only for spectacle. Do not use em dashes.

Good details include:

- How simple or unusual the prompt was.
- How much human guidance was required.
- How long it took or how much it cost.
- What made the result surprising.
- Whether the result was reproduced, verified, or is still only a claim.

Keep it to one or two short sentences. Write plainly and conversationally. Avoid filler such as “this demonstrates the potential of AI,” “why it matters,” or other canned conclusions.

Example:

> Dmitry Rybin used four prompts containing 58 words in total. The later prompts instructed the model to continue and produce a complete counterexample.

## Source links

Show the actual URL as the link text so the reader can see where they are going. Do not use generic labels such as “Read the announcement,” “Learn more,” or “Source.”

Prefer the original post, paper, repository, disclosure, or experiment over a news article summarizing it.

## Accuracy

- Check the spelling of every person's name and every technical term.
- Confirm the exact model and model variant; do not infer one from a nearby example.
- Confirm whether a vulnerability was a zero-day or an N-day.
- Get CVE identifiers and CVSS scores from the CVE's CNA or another authoritative vulnerability record.
- Distinguish a claimed result from one that has been independently reproduced, peer reviewed, or formally verified.
- If sources disagree, preserve the uncertainty instead of choosing the more exciting version.

## Voice

- Start from my framing and wording.
- Keep sentences direct, neutral, and concrete.
- Prefer measured quantities and specific outcomes over adjectives.
- Do not add hype or editorial judgment I did not provide.
- Do not use em dashes.
- AI assistance should help put my thoughts on the page, not make the writing sound AI-generated.

## Checklist

Before adding an item, ask:

- Does the title say what and how, without the author?
- Does the description identify the author or organization?
- Does the description add one genuinely interesting detail?
- Is every factual claim supported by the linked source?
- Is the visible link the real URL?
- Does it sound like something I would write?
