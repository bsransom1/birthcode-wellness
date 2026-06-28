export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  content: string;
  image?: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "what-is-a-birthcode-health-diagram",
    title: "What Is a Birthcode Health Diagram?",
    excerpt:
      "How Aleksandrov's Numeric Psychoanalysis maps your energetic pattern, and why that changes how you approach your health.",
    date: "2025-03-15",
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=1200&q=80",
    content: `
Your body carries a pattern set from birth. Most wellness advice ignores that and treats each symptom on its own.

## The Birthcode Concept

Aleksandrov's Numeric Psychoanalysis is the basis of the Birthcode health diagram. It is a structured way to understand how your body handles stress, absorbs nutrients, and responds to your environment. It is not astrology. It is a clinical framework built from birth data.

Think of it as a manual for your physiology. General advice might say eat more greens or reduce stress. Your Birthcode shows which systems need attention first, which phytonutrients your body can use, and where blockages may be slowing recovery.

## What Makes It Different

Western medicine is strong in acute care and weaker on chronic, multi-system problems. TCM sees the body as connected, but without clinical grounding it can feel vague. Birthcode work sits between the two: a personal map backed by years of clinical observation.

## What You'll Discover

Before your consultation, I prepare your Birthcode health diagram from your birth data. It is not a generic quiz result.

You will learn:
- Which organ systems are your primary focus areas
- Phytonutrient recommendations matched to your pattern
- Practices that fit your specific configuration
- Lifestyle changes that support your case

## Ready to See Your Map?

If you have tried plenty of approaches and still feel like you are guessing, your Birthcode diagram may be the missing piece. Book a consultation and we will walk through what your body has been showing you.
    `.trim(),
  },
  {
    slug: "why-your-icu-nurse-became-a-tcm-practitioner",
    title: "Why Your ICU Nurse Became a TCM Practitioner",
    excerpt:
      "After 27 years in acute care, Mariya found a different way to answer the question she kept asking at the bedside.",
    date: "2025-02-28",
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1200&q=80",
    content: `
For 27 years I worked in the ICU, high-risk obstetrics, labor and delivery, and home care. I saw people recover under pressure. I also saw the same patients return when nobody had addressed the root cause.

## The Question That Wouldn't Go Away

In clinical settings we treat what we can measure: blood pressure, labs, imaging. That works until it does not. When patients came back with the same complaints, I kept asking: what is actually causing this?

That question got personal when I dealt with shoulder and back injuries and later a follicular lymphoma diagnosis. Standard care helped, but it did not explain the full picture.

## Finding the Intersection

My search led me to Traditional Chinese Medicine and Aleksandrov's Numeric Psychoanalysis. I did not leave nursing behind. TCM gave me language for the body as a connected system. Birthcode work gave me a map for each person.

The body is built to recover. It needs the right map.

## Why This Matters for You

You do not have to choose between Western medicine and Eastern frameworks. You get both: the rigor of 27 years as an RN and tools that address what labs and scans often miss.

I bring the same precision I used in the ICU. The focus is the whole person, not just the complaint in front of us.

## Your Turn

If you have bounced between specialists without clear answers, you do not have to keep doing that alone. Book a consultation and we will read your Birthcode together.
    `.trim(),
  },
  {
    slug: "the-root-cause-question",
    title: "The Root Cause Question: What Western Medicine Often Misses",
    excerpt:
      "Symptoms are signals. Asking about root cause changes what treatment looks like.",
    date: "2025-01-20",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=1200&q=80",
    content: `
Walk into most clinics and the first question is: what are your symptoms? That is a reasonable start. Symptoms tell you something is wrong. But if you stop there, you are treating the alarm, not the fire.

## Symptoms vs. Root Causes

Western medicine has saved countless lives through surgery, emergency care, and targeted drugs. Its strength in acute care becomes a limit in chronic illness.

When care focuses only on symptoms, the cycle repeats: treat the headache, suppress the inflammation, manage the fatigue. The symptom may fade, but the underlying imbalance often shows up somewhere else.

TCM understood this long ago. The first question is not always what hurts. It is what pattern is showing up through the pain.

## The Three-Layer Approach

In my practice I use three lenses:

**Clinical precision (Western nursing):** Anatomy, physiology, and evidence-based care. Knowing when something needs urgent medical attention and when the body needs support to heal.

**Energetic balance (TCM):** The body as connected systems. Treat the pattern, not just the presentation.

**Birthcode work:** Your energetic configuration. Which systems need priority support and which interventions fit your physiology.

## What Changes When You Ask the Right Question

Most clients who find me have already seen specialists, tried supplements, and changed their diet. The shift happens when we stop chasing symptoms and start reading the map.

Your Birthcode diagram shows where your body has been compensating, what you may not be absorbing well, and which habits are working against recovery.

## Start With the Map

You probably do not need another generic supplement list. You need a plan built for your body. That is what a consultation is for.
    `.trim(),
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function getAllSlugs(): string[] {
  return blogPosts.map((post) => post.slug);
}
