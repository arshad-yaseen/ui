import { Basic } from "@/content/ui/components/button/basic";
import { Sizes } from "@/content/ui/components/button/sizes";
import { Colors } from "@/content/ui/components/button/colors";
import { Icons } from "@/content/ui/components/button/icons";
import { Loading } from "@/content/ui/components/button/loading";
import { AsLink } from "@/content/ui/components/button/as-link";
import { Demo } from "@/components/book/demo";
import { PropsTable } from "@/components/book/props-table";
import { A } from "@arshad/ui/components/prose/anchor";
import { H2 } from "@arshad/ui/components/prose/heading";
import { InlineCode } from "@arshad/ui/components/prose/inline-code";
import { P } from "@arshad/ui/components/prose/paragraph";
import type { Article } from "@/lib/content";

export const button = {
  slug: "button",
  title: "Button",
  description: "Triggers an action.",
  body: (
    <>
      <Demo name="ui/components/button/basic">
        <Basic />
      </Demo>

      <H2>Sizes</H2>
      <Demo name="ui/components/button/sizes">
        <Sizes />
      </Demo>

      <H2>Colors</H2>
      <Demo name="ui/components/button/colors">
        <Colors />
      </Demo>

      <H2>Icons</H2>
      <P>
        An icon-only button needs an <InlineCode>aria-label</InlineCode>.
      </P>
      <Demo name="ui/components/button/icons">
        <Icons />
      </Demo>

      <H2>Loading</H2>
      <P>Disable the button and put a loader beside its label.</P>
      <Demo name="ui/components/button/loading">
        <Loading />
      </Demo>

      <H2>Link</H2>
      <P>
        Use <InlineCode>buttonVariants</InlineCode> to style a link as a button.
      </P>
      <Demo name="ui/components/button/as-link">
        <AsLink />
      </Demo>

      <H2>API</H2>
      <PropsTable
        rows={[
          { name: "variant", type: '"solid" | "outline" | "plain"', default: '"solid"' },
          {
            name: "color",
            type: '"neutral" | "dark/white" | "accent" | "success" | "danger"',
            default: '"dark/white" when solid, "neutral" otherwise',
          },
          { name: "size", type: '"sm" | "md" | "lg"', default: '"md"' },
        ]}
      />
      <P>
        Plus everything from{" "}
        <A href="https://base-ui.com/react/components/button">Base UI Button</A>.
      </P>
    </>
  ),
} satisfies Article;
