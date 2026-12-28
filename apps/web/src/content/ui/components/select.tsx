import { Basic } from "@/content/ui/components/select/basic";
import { Multiple } from "@/content/ui/components/select/multiple";
import { Grouped } from "@/content/ui/components/select/grouped";
import { Descriptions } from "@/content/ui/components/select/descriptions";
import { Icons } from "@/content/ui/components/select/icons";
import { Avatars } from "@/content/ui/components/select/avatars";
import { Sizes } from "@/content/ui/components/select/sizes";
import { Disabled } from "@/content/ui/components/select/disabled";
import { ReadOnly } from "@/content/ui/components/select/read-only";
import { Invalid } from "@/content/ui/components/select/invalid";
import { Demo } from "@/components/book/demo";
import { PropsTable } from "@/components/book/props-table";
import { A } from "@arshad/ui/components/prose/anchor";
import { H2 } from "@arshad/ui/components/prose/heading";
import { P } from "@arshad/ui/components/prose/paragraph";
import type { Article } from "@/lib/content";

export const select = {
  slug: "select",
  title: "Select",
  description: "Choose one or more values from a dropdown menu.",
  body: (
    <>
      <Demo name="ui/components/select/basic">
        <Basic />
      </Demo>

      <H2>Multiple</H2>
      <P>The list stays open while you choose.</P>
      <Demo name="ui/components/select/multiple">
        <Multiple />
      </Demo>

      <H2>Grouped</H2>
      <Demo name="ui/components/select/grouped">
        <Grouped />
      </Demo>

      <H2>Descriptions</H2>
      <Demo name="ui/components/select/descriptions">
        <Descriptions />
      </Demo>

      <H2>Icons</H2>
      <Demo name="ui/components/select/icons">
        <Icons />
      </Demo>

      <H2>Avatars</H2>
      <Demo name="ui/components/select/avatars">
        <Avatars />
      </Demo>

      <H2>Sizes</H2>
      <Demo name="ui/components/select/sizes">
        <Sizes />
      </Demo>

      <H2>Disabled</H2>
      <Demo name="ui/components/select/disabled">
        <Disabled />
      </Demo>

      <H2>Read-only</H2>
      <Demo name="ui/components/select/read-only">
        <ReadOnly />
      </Demo>

      <H2>Invalid</H2>
      <Demo name="ui/components/select/invalid">
        <Invalid />
      </Demo>

      <H2>API</H2>
      <PropsTable
        part="Select.Trigger"
        rows={[{ name: "size", type: '"sm" | "md" | "lg"', default: '"md"' }]}
      />
      <PropsTable
        part="Select.Positioner"
        rows={[{ name: "sideOffset", type: "number", default: "4" }]}
      />
      <P>
        Plus everything from{" "}
        <A href="https://base-ui.com/react/components/select">Base UI Select</A>.
      </P>
    </>
  ),
} satisfies Article;
