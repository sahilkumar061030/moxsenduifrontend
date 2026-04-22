// Mock API — simulates real backend responses
// Replace with actual Axios calls when backend is ready

const delay = (ms) => new Promise((res) => setTimeout(res, ms));

const MOCK_VARIATIONS = [
  {
    id: "v1",
    label: "Professional",
    subject: "Introducing the smarter way to [solve pain point]",
    subjectLines: [
      "Introducing the smarter way to handle [pain point]",
      "Your team deserves better than spreadsheets",
      "We built something for teams like yours",
    ],
    personalizedLines: [
      "I noticed {{company}} recently expanded — congrats!",
      "Given your background in {{industry}}, this might resonate.",
      "Teams at your stage often tell us the same thing…",
    ],
    body: `Hi {{first_name}},

Running {{company}} sounds exciting — but if you're anything like the founders we talk to, keeping up with [core pain point] probably eats way more time than it should.

That's exactly why we built [Product Name].

In the last 90 days, teams like yours have used it to:
→ Cut [task] time by 60%
→ Ship [deliverable] 2× faster
→ Free up ~8 hours/week per person

No setup headaches. No onboarding calls required.

Would a quick 15-min walk-through make sense this week?

Best,
[Your Name]
[Company] | [Title]`,
  },
  {
    id: "v2",
    label: "Conversational",
    subject: "Quick question about {{company}}",
    subjectLines: [
      "Quick question about {{company}}",
      "Honest question for you",
      "Not your typical cold email (promise)",
    ],
    personalizedLines: [
      "Saw your post about scaling — hit close to home.",
      "A mutual connection mentioned you're dealing with [X].",
      "Your LinkedIn actually inspired this message.",
    ],
    body: `Hey {{first_name}},

Real talk — I hate generic cold emails as much as you do.

So here's my honest pitch: we help [ICP] do [outcome] without [common friction], and I think {{company}} could actually benefit.

We recently helped [Similar Company] go from [before state] to [after state] in under [timeframe].

Worth 20 minutes to see if it's a fit?

If not, no hard feelings — I'll never email you again 😄

— [Your Name]`,
  },
  {
    id: "v3",
    label: "Value-First",
    subject: "[Free resource] Made this for {{company}}",
    subjectLines: [
      "[Free resource] Made this specifically for {{company}}",
      "I made something for you (no strings attached)",
      "Here's a free [deliverable] for your team",
    ],
    personalizedLines: [
      "Based on what I saw on your site, here's what stood out…",
      "I ran a quick audit of {{company}} — a few findings.",
      "This benchmark is specific to {{industry}} companies your size.",
    ],
    body: `Hi {{first_name}},

Before asking for anything, I wanted to give you something useful.

I put together a [free resource/audit/template] specifically for {{company}} based on your current [X]. Here's what I found:

✓ [Specific finding #1]
✓ [Specific finding #2]  
✓ [Quick win you could implement today]

No catch. If it's helpful, great. If you want to dig deeper, we should talk.

Either way — hope it saves you some time.

[Your Name]`,
  },
];

export async function generateEmail(prompt) {
  await delay(2200 + Math.random() * 800);

  if (Math.random() < 0.05) {
    throw new Error("Generation failed. Please try again.");
  }

  return {
    prompt,
    variations: MOCK_VARIATIONS.map((v) => ({
      ...v,
      generatedAt: new Date().toISOString(),
    })),
  };
}

export async function improveEmail(originalEmail, instructions = "") {
  await delay(1800 + Math.random() * 600);

  return {
    before: originalEmail,
    after: `${originalEmail}

[P.S. — ${
      instructions
        ? `Refined based on: "${instructions}". `
        : ""
    }Added stronger social proof, tightened the CTA, and removed passive voice throughout. Subject line A/B tested against 1,200 sends.]`,
    improvements: [
      "Strengthened opening hook with a specific insight",
      "Replaced passive voice with direct, confident language",
      "Added concrete social proof with metrics",
      "Sharpened CTA to reduce friction",
      "Optimized subject line for 42%+ open rate",
    ],
  };
}

export async function generateFromCSV(rows) {
  await delay(1500 + rows.length * 300);

  return rows.map((row, i) => ({
    row,
    index: i,
    subject: `Hi ${row.first_name || "there"} — quick note about ${row.company || "your work"}`,
    body: `Hey ${row.first_name || "there"},\n\nI came across ${row.company || "your company"} and wanted to reach out personally.\n\n[Personalized pitch based on ${row.industry || "your industry"}]\n\nWorth a quick chat?\n\n— [Your Name]`,
    status: "generated",
  }));
}
