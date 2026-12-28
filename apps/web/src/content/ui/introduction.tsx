import { A } from "@arshad/ui/components/prose/anchor";
import { H2 } from "@arshad/ui/components/prose/heading";
import { P } from "@arshad/ui/components/prose/paragraph";
import type { Article } from "@/lib/content";
import { site } from "@/lib/site";

const AGENT_DOCS = `${site.repository}/blob/main/agents` as const;

export const introduction = {
  slug: "introduction",
  title: "Introduction",
  description: "The design system this site is built with.",
  body: (
    <>
      <P>
        arshad/ui is my design system for building interfaces with agents. It comes from years of
        building and leading design systems for large products from scratch.
      </P>
      <P>
        Many design systems were made for people writing every interface by hand. They get harder to
        keep consistent over time, and they hold agents back. This one is made for agents from the
        start, so they can build fast, do their best design work, and leave a system that lasts.
      </P>
      <P>
        Components use <A href="https://base-ui.com">Base UI</A> for behavior and{" "}
        <A href="https://tailwindcss.com">Tailwind CSS</A> for styling. They’re built to WCAG 2.2
        AA, work with a keyboard, a mouse, and touch in every major browser, and support dark mode,
        high contrast, and reduced motion. They’re also made to be fast.
      </P>
      <P>I add components as I need them, so more are on the way.</P>

      <H2>Agent docs</H2>
      <P>
        The rules are written down for agents in documents on{" "}
        <A href={`${AGENT_DOCS}/design.md`}>design</A> and{" "}
        <A href={`${AGENT_DOCS}/code.md`}>code</A>. They cover everything from spacing, color, and
        motion to architecture, naming, and performance, and you can use them in your own projects
        too.
      </P>
      <P>
        Some rules may feel strange at first. For example, components write out their light and dark
        colors instead of relying on tokens that switch by themselves. They make more sense over
        time.
      </P>

      <H2>How to use it</H2>
      <P>
        There’s no CLI and no package to install. The code is on{" "}
        <A href={site.repository}>GitHub</A>, so read it, learn from it, and take what helps you.
      </P>
    </>
  ),
} satisfies Article;
