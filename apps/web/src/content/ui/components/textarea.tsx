import { Basic } from "@/content/ui/components/textarea/basic";
import { Sizes } from "@/content/ui/components/textarea/sizes";
import { Disabled } from "@/content/ui/components/textarea/disabled";
import { ReadOnly } from "@/content/ui/components/textarea/read-only";
import { Invalid } from "@/content/ui/components/textarea/invalid";
import { Demo } from "@/components/book/demo";
import { PropsTable } from "@/components/book/props-table";
import { H2 } from "@arshad/ui/components/prose/heading";
import { InlineCode } from "@arshad/ui/components/prose/inline-code";
import { P } from "@arshad/ui/components/prose/paragraph";
import type { Article } from "@/lib/content";

export const textarea = {
  slug: "textarea",
  title: "Textarea",
  description: "A multi-line text field.",
  body: (
    <>
      <Demo name="ui/components/textarea/basic">
        <Basic />
      </Demo>

      <H2>Sizes</H2>
      <Demo name="ui/components/textarea/sizes">
        <Sizes />
      </Demo>

      <H2>Disabled</H2>
      <Demo name="ui/components/textarea/disabled">
        <Disabled />
      </Demo>

      <H2>Read-only</H2>
      <Demo name="ui/components/textarea/read-only">
        <ReadOnly />
      </Demo>

      <H2>Invalid</H2>
      <Demo name="ui/components/textarea/invalid">
        <Invalid />
      </Demo>

      <H2>API</H2>
      <PropsTable rows={[{ name: "size", type: '"sm" | "md" | "lg"', default: '"md"' }]} />
      <P>
        Plus the native <InlineCode>textarea</InlineCode> attributes.
      </P>
    </>
  ),
} satisfies Article;
