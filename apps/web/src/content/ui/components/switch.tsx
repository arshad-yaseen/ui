import { Basic } from "@/content/ui/components/switch/basic";
import { Settings } from "@/content/ui/components/switch/settings";
import { Sizes } from "@/content/ui/components/switch/sizes";
import { Rounded } from "@/content/ui/components/switch/rounded";
import { Disabled } from "@/content/ui/components/switch/disabled";
import { ReadOnly } from "@/content/ui/components/switch/read-only";
import { Invalid } from "@/content/ui/components/switch/invalid";
import { Demo } from "@/components/book/demo";
import { PropsTable } from "@/components/book/props-table";
import { A } from "@arshad/ui/components/prose/anchor";
import { H2 } from "@arshad/ui/components/prose/heading";
import { P } from "@arshad/ui/components/prose/paragraph";
import type { Article } from "@/lib/content";

export const switchArticle = {
  slug: "switch",
  title: "Switch",
  description: "Turn a setting on or off, right away.",
  body: (
    <>
      <Demo name="ui/components/switch/basic">
        <Basic />
      </Demo>

      <H2>Settings</H2>
      <Demo name="ui/components/switch/settings">
        <Settings />
      </Demo>

      <H2>Sizes</H2>
      <Demo name="ui/components/switch/sizes">
        <Sizes />
      </Demo>

      <H2>Rounded</H2>
      <P>Round the root and the thumb follows.</P>
      <Demo name="ui/components/switch/rounded">
        <Rounded />
      </Demo>

      <H2>Disabled</H2>
      <Demo name="ui/components/switch/disabled">
        <Disabled />
      </Demo>

      <H2>Read-only</H2>
      <Demo name="ui/components/switch/read-only">
        <ReadOnly />
      </Demo>

      <H2>Invalid</H2>
      <Demo name="ui/components/switch/invalid">
        <Invalid />
      </Demo>

      <H2>API</H2>
      <PropsTable
        part="Switch.Root"
        rows={[{ name: "size", type: '"sm" | "md" | "lg"', default: '"md"' }]}
      />
      <P>
        Plus everything from{" "}
        <A href="https://base-ui.com/react/components/switch">Base UI Switch</A>.
      </P>
    </>
  ),
} satisfies Article;
