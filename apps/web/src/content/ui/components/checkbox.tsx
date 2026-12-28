import { Basic } from "@/content/ui/components/checkbox/basic";
import { Description } from "@/content/ui/components/checkbox/description";
import { Group } from "@/content/ui/components/checkbox/group";
import { Parent } from "@/content/ui/components/checkbox/parent";
import { Sizes } from "@/content/ui/components/checkbox/sizes";
import { Disabled } from "@/content/ui/components/checkbox/disabled";
import { ReadOnly } from "@/content/ui/components/checkbox/read-only";
import { Invalid } from "@/content/ui/components/checkbox/invalid";
import { Demo } from "@/components/book/demo";
import { PropsTable } from "@/components/book/props-table";
import { A } from "@arshad/ui/components/prose/anchor";
import { H2 } from "@arshad/ui/components/prose/heading";
import { InlineCode } from "@arshad/ui/components/prose/inline-code";
import { P } from "@arshad/ui/components/prose/paragraph";
import type { Article } from "@/lib/content";

export const checkbox = {
  slug: "checkbox",
  title: "Checkbox",
  description: "Turn one option on, or choose any number from a list.",
  body: (
    <>
      <Demo name="ui/components/checkbox/basic">
        <Basic />
      </Demo>

      <H2>Description</H2>
      <Demo name="ui/components/checkbox/description">
        <Description />
      </Demo>

      <H2>Group</H2>
      <Demo name="ui/components/checkbox/group">
        <Group />
      </Demo>

      <H2>Parent</H2>
      <P>One checkbox controls the rest, with a dash when only some are checked.</P>
      <Demo name="ui/components/checkbox/parent">
        <Parent />
      </Demo>

      <H2>Sizes</H2>
      <Demo name="ui/components/checkbox/sizes">
        <Sizes />
      </Demo>

      <H2>Disabled</H2>
      <Demo name="ui/components/checkbox/disabled">
        <Disabled />
      </Demo>

      <H2>Read-only</H2>
      <Demo name="ui/components/checkbox/read-only">
        <ReadOnly />
      </Demo>

      <H2>Invalid</H2>
      <Demo name="ui/components/checkbox/invalid">
        <Invalid />
      </Demo>

      <H2>API</H2>
      <PropsTable
        part="Checkbox.Root"
        rows={[{ name: "size", type: '"sm" | "md" | "lg"', default: '"md"' }]}
      />
      <P>
        Plus everything from{" "}
        <A href="https://base-ui.com/react/components/checkbox">Base UI Checkbox</A>, with{" "}
        <A href="https://base-ui.com/react/components/checkbox-group">Checkbox Group</A> as{" "}
        <InlineCode>Checkbox.Group</InlineCode>.
      </P>
    </>
  ),
} satisfies Article;
