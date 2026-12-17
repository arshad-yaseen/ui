import { Basic } from "@/content/ui/components/tabs/basic";
import { Icons } from "@/content/ui/components/tabs/icons";
import { Line } from "@/content/ui/components/tabs/line";
import { Vertical } from "@/content/ui/components/tabs/vertical";
import { Links } from "@/content/ui/components/tabs/links";
import { Sizes } from "@/content/ui/components/tabs/sizes";
import { Rounded } from "@/content/ui/components/tabs/rounded";
import { Disabled } from "@/content/ui/components/tabs/disabled";
import { Demo } from "@/components/book/demo";
import { PropsTable } from "@/components/book/props-table";
import { A } from "@arshad/ui/components/prose/anchor";
import { H2 } from "@arshad/ui/components/prose/heading";
import { P } from "@arshad/ui/components/prose/paragraph";
import type { Article } from "@/lib/content";

export const tabs = {
  slug: "tabs",
  title: "Tabs",
  description: "Switch between related views in the same place.",
  body: (
    <>
      <Demo name="ui/components/tabs/basic">
        <Basic />
      </Demo>

      <H2>Icons</H2>
      <Demo name="ui/components/tabs/icons">
        <Icons />
      </Demo>

      <H2>Line</H2>
      <P>Scrolls sideways when the tabs don’t fit.</P>
      <Demo name="ui/components/tabs/line">
        <Line />
      </Demo>

      <H2>Vertical</H2>
      <Demo name="ui/components/tabs/vertical">
        <Vertical />
      </Demo>

      <H2>Links</H2>
      <P>Give each tab its own page.</P>
      <Demo name="ui/components/tabs/links">
        <Links />
      </Demo>

      <H2>Sizes</H2>
      <Demo name="ui/components/tabs/sizes">
        <Sizes />
      </Demo>

      <H2>Rounded</H2>
      <P>Round the list and the thumb follows.</P>
      <Demo name="ui/components/tabs/rounded">
        <Rounded />
      </Demo>

      <H2>Disabled</H2>
      <Demo name="ui/components/tabs/disabled">
        <Disabled />
      </Demo>

      <H2>API</H2>
      <PropsTable
        part="Tabs.List"
        rows={[
          { name: "variant", type: '"fill" | "line"', default: '"fill"' },
          { name: "size", type: '"sm" | "md" | "lg"', default: '"md"' },
        ]}
      />
      <PropsTable
        part="Tabs.Indicator"
        rows={[{ name: "renderBeforeHydration", type: "boolean", default: "true" }]}
      />
      <P>
        Plus everything from <A href="https://base-ui.com/react/components/tabs">Base UI Tabs</A>.
      </P>
    </>
  ),
} satisfies Article;
