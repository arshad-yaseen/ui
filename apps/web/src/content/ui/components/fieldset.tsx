import { Basic } from "@/content/ui/components/fieldset/basic";
import { Disabled } from "@/content/ui/components/fieldset/disabled";
import { Demo } from "@/components/book/demo";
import { A } from "@arshad/ui/components/prose/anchor";
import { H2 } from "@arshad/ui/components/prose/heading";
import { P } from "@arshad/ui/components/prose/paragraph";
import type { Article } from "@/lib/content";

export const fieldset = {
  slug: "fieldset",
  title: "Fieldset",
  description: "A group of fields under one legend.",
  body: (
    <>
      <Demo name="ui/components/fieldset/basic">
        <Basic />
      </Demo>

      <H2>Disabled</H2>
      <P>Disables every field in the group at once.</P>
      <Demo name="ui/components/fieldset/disabled">
        <Disabled />
      </Demo>

      <H2>API</H2>
      <P>
        Everything from <A href="https://base-ui.com/react/components/fieldset">Base UI Fieldset</A>
        .
      </P>
    </>
  ),
} satisfies Article;
