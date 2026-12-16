import { Basic } from "@/content/ui/components/badge/basic";
import { Outline } from "@/content/ui/components/badge/outline";
import { Colors } from "@/content/ui/components/badge/colors";
import { Sizes } from "@/content/ui/components/badge/sizes";
import { Demo } from "@/components/book/demo";
import { PropsTable } from "@/components/book/props-table";
import { H2 } from "@arshad/ui/components/prose/heading";
import { InlineCode } from "@arshad/ui/components/prose/inline-code";
import { P } from "@arshad/ui/components/prose/paragraph";
import type { Article } from "@/lib/content";

export const badge = {
  slug: "badge",
  title: "Badge",
  description: "Shows a status, a label, or a count.",
  body: (
    <>
      <Demo name="ui/components/badge/basic">
        <Basic />
      </Demo>

      <H2>Outline</H2>
      <Demo name="ui/components/badge/outline">
        <Outline />
      </Demo>

      <H2>Colors</H2>
      <Demo name="ui/components/badge/colors">
        <Colors />
      </Demo>

      <H2>Sizes</H2>
      <Demo name="ui/components/badge/sizes">
        <Sizes />
      </Demo>

      <H2>API</H2>
      <PropsTable
        rows={[
          { name: "variant", type: '"soft" | "outline"', default: '"soft"' },
          {
            name: "color",
            type: '"neutral" | "accent" | "success" | "warning" | "danger"',
            default: '"neutral"',
          },
          { name: "size", type: '"sm" | "md" | "lg"', default: '"md"' },
        ]}
      />
      <P>
        Plus <InlineCode>render</InlineCode> and the native <InlineCode>span</InlineCode>{" "}
        attributes.
      </P>
    </>
  ),
} satisfies Article;
