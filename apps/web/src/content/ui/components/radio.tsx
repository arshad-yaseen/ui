import { Basic } from "@/content/ui/components/radio/basic";
import { Descriptions } from "@/content/ui/components/radio/descriptions";
import { Sizes } from "@/content/ui/components/radio/sizes";
import { Disabled } from "@/content/ui/components/radio/disabled";
import { ReadOnly } from "@/content/ui/components/radio/read-only";
import { Invalid } from "@/content/ui/components/radio/invalid";
import { Demo } from "@/components/book/demo";
import { PropsTable } from "@/components/book/props-table";
import { A } from "@arshad/ui/components/prose/anchor";
import { H2 } from "@arshad/ui/components/prose/heading";
import { InlineCode } from "@arshad/ui/components/prose/inline-code";
import { P } from "@arshad/ui/components/prose/paragraph";
import type { Article } from "@/lib/content";

export const radio = {
  slug: "radio",
  title: "Radio",
  description: "Choose one option from a short list.",
  body: (
    <>
      <Demo name="ui/components/radio/basic">
        <Basic />
      </Demo>

      <H2>Descriptions</H2>
      <Demo name="ui/components/radio/descriptions">
        <Descriptions />
      </Demo>

      <H2>Sizes</H2>
      <Demo name="ui/components/radio/sizes">
        <Sizes />
      </Demo>

      <H2>Disabled</H2>
      <Demo name="ui/components/radio/disabled">
        <Disabled />
      </Demo>

      <H2>Read-only</H2>
      <Demo name="ui/components/radio/read-only">
        <ReadOnly />
      </Demo>

      <H2>Invalid</H2>
      <Demo name="ui/components/radio/invalid">
        <Invalid />
      </Demo>

      <H2>API</H2>
      <PropsTable
        part="Radio.Root"
        rows={[{ name: "size", type: '"sm" | "md" | "lg"', default: '"md"' }]}
      />
      <P>
        Plus everything from{" "}
        <A href="https://base-ui.com/react/components/radio-group">Base UI Radio Group</A>, with the
        group as <InlineCode>Radio.Group</InlineCode>.
      </P>
    </>
  ),
} satisfies Article;
