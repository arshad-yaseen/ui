import { Basic } from "@/content/ui/components/input/basic";
import { WithButton } from "@/content/ui/components/input/with-button";
import { Sizes } from "@/content/ui/components/input/sizes";
import { Disabled } from "@/content/ui/components/input/disabled";
import { ReadOnly } from "@/content/ui/components/input/read-only";
import { Invalid } from "@/content/ui/components/input/invalid";
import { Demo } from "@/components/book/demo";
import { PropsTable } from "@/components/book/props-table";
import { A } from "@arshad/ui/components/prose/anchor";
import { H2 } from "@arshad/ui/components/prose/heading";
import { P } from "@arshad/ui/components/prose/paragraph";
import type { Article } from "@/lib/content";

export const input = {
  slug: "input",
  title: "Input",
  description: "A single-line text field.",
  body: (
    <>
      <Demo name="ui/components/input/basic">
        <Basic />
      </Demo>

      <H2>With button</H2>
      <Demo name="ui/components/input/with-button">
        <WithButton />
      </Demo>

      <H2>Sizes</H2>
      <Demo name="ui/components/input/sizes">
        <Sizes />
      </Demo>

      <H2>Disabled</H2>
      <Demo name="ui/components/input/disabled">
        <Disabled />
      </Demo>

      <H2>Read-only</H2>
      <Demo name="ui/components/input/read-only">
        <ReadOnly />
      </Demo>

      <H2>Invalid</H2>
      <Demo name="ui/components/input/invalid">
        <Invalid />
      </Demo>

      <H2>API</H2>
      <PropsTable rows={[{ name: "size", type: '"sm" | "md" | "lg"', default: '"md"' }]} />
      <P>
        Plus everything from <A href="https://base-ui.com/react/components/input">Base UI Input</A>.
      </P>
    </>
  ),
} satisfies Article;
