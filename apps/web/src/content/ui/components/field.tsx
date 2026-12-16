import { Basic } from "@/content/ui/components/field/basic";
import { Horizontal } from "@/content/ui/components/field/horizontal";
import { Controls } from "@/content/ui/components/field/controls";
import { Disabled } from "@/content/ui/components/field/disabled";
import { Invalid } from "@/content/ui/components/field/invalid";
import { Demo } from "@/components/book/demo";
import { PropsTable } from "@/components/book/props-table";
import { A } from "@arshad/ui/components/prose/anchor";
import { H2, H3 } from "@arshad/ui/components/prose/heading";
import { InlineCode } from "@arshad/ui/components/prose/inline-code";
import { P } from "@arshad/ui/components/prose/paragraph";
import type { Article } from "@/lib/content";

export const field = {
  slug: "field",
  title: "Field",
  description: "A label, description, and error for one control.",
  body: (
    <>
      <Demo name="ui/components/field/basic">
        <Basic />
      </Demo>

      <H2>Horizontal</H2>
      <P>Puts the text beside the control, and stacks when space runs out.</P>
      <Demo name="ui/components/field/horizontal">
        <Horizontal />
      </Demo>

      <H2>Controls</H2>
      <P>Works with every control.</P>
      <Demo name="ui/components/field/controls">
        <Controls />
      </Demo>

      <H2>Disabled</H2>
      <P>Disables the control and dims its text.</P>
      <Demo name="ui/components/field/disabled">
        <Disabled />
      </Demo>

      <H2>Invalid</H2>
      <P>Shows an error below the control.</P>
      <Demo name="ui/components/field/invalid">
        <Invalid />
      </Demo>

      <H2>API</H2>

      <H3>
        <InlineCode>Field.Root</InlineCode>
      </H3>
      <PropsTable
        rows={[{ name: "orientation", type: '"vertical" | "horizontal"', default: '"vertical"' }]}
      />
      <P>
        Plus everything from <A href="https://base-ui.com/react/components/field">Base UI Field</A>,
        with <InlineCode>Input</InlineCode> and <InlineCode>Textarea</InlineCode> in place of{" "}
        <InlineCode>Field.Control</InlineCode>.
      </P>
    </>
  ),
} satisfies Article;
