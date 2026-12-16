import { Basic } from "@/content/ui/components/checkbox/basic";
import { Description } from "@/content/ui/components/checkbox/description";
import { Group } from "@/content/ui/components/checkbox/group";
import { Parent } from "@/content/ui/components/checkbox/parent";
import { Sizes } from "@/content/ui/components/checkbox/sizes";
import { Disabled } from "@/content/ui/components/checkbox/disabled";
import { Invalid } from "@/content/ui/components/checkbox/invalid";
import { Demo } from "@/components/book/demo";
import { PropsTable } from "@/components/book/props-table";
import { A } from "@arshad/ui/components/prose/anchor";
import { H2, H3 } from "@arshad/ui/components/prose/heading";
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
      <P>Add supporting text below the label.</P>
      <Demo name="ui/components/checkbox/description">
        <Description />
      </Demo>

      <H2>Group</H2>
      <P>Share one value between several checkboxes.</P>
      <Demo name="ui/components/checkbox/group">
        <Group />
      </Demo>

      <H2>Parent</H2>
      <P>Let one checkbox control the rest, with a dash when only some are ticked.</P>
      <Demo name="ui/components/checkbox/parent">
        <Parent />
      </Demo>

      <H2>Sizes</H2>
      <P>Three sizes to fit different layouts.</P>
      <Demo name="ui/components/checkbox/sizes">
        <Sizes />
      </Demo>

      <H2>Disabled</H2>
      <P>Disable the whole group or individual options.</P>
      <Demo name="ui/components/checkbox/disabled">
        <Disabled />
      </Demo>

      <H2>Invalid</H2>
      <P>Shows an error state when the value is invalid.</P>
      <Demo name="ui/components/checkbox/invalid">
        <Invalid />
      </Demo>

      <H2>API</H2>

      <H3>
        <InlineCode>Checkbox.Root</InlineCode>
      </H3>
      <PropsTable rows={[{ name: "size", type: '"sm" | "md" | "lg"', default: '"md"' }]} />
      <P>
        Plus everything from{" "}
        <A href="https://base-ui.com/react/components/checkbox">Base UI Checkbox</A>, with{" "}
        <A href="https://base-ui.com/react/components/checkbox-group">Checkbox Group</A> as{" "}
        <InlineCode>Checkbox.Group</InlineCode>.
      </P>
    </>
  ),
} satisfies Article;
