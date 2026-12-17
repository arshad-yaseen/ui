import { Basic } from "@/content/ui/components/menu/basic";
import { Search } from "@/content/ui/components/menu/search";
import { CheckboxAndRadio } from "@/content/ui/components/menu/checkbox-and-radio";
import { Descriptions } from "@/content/ui/components/menu/descriptions";
import { Submenu } from "@/content/ui/components/menu/submenu";
import { Links } from "@/content/ui/components/menu/links";
import { MultipleTriggers } from "@/content/ui/components/menu/multiple-triggers";
import { Arrow } from "@/content/ui/components/menu/arrow";
import { Demo } from "@/components/book/demo";
import { PropsTable } from "@/components/book/props-table";
import { A } from "@arshad/ui/components/prose/anchor";
import { H2 } from "@arshad/ui/components/prose/heading";
import { InlineCode } from "@arshad/ui/components/prose/inline-code";
import { P } from "@arshad/ui/components/prose/paragraph";
import type { Article } from "@/lib/content";

export const menu = {
  slug: "menu",
  title: "Menu",
  description: "A list of actions that opens from a button.",
  body: (
    <>
      <Demo name="ui/components/menu/basic">
        <Basic />
      </Demo>

      <H2>Search</H2>
      <P>Typing also finds items inside submenus.</P>
      <Demo name="ui/components/menu/search">
        <Search />
      </Demo>

      <H2>Checkbox and radio</H2>
      <P>The menu stays open while you choose.</P>
      <Demo name="ui/components/menu/checkbox-and-radio">
        <CheckboxAndRadio />
      </Demo>

      <H2>Descriptions</H2>
      <Demo name="ui/components/menu/descriptions">
        <Descriptions />
      </Demo>

      <H2>Submenu</H2>
      <Demo name="ui/components/menu/submenu">
        <Submenu />
      </Demo>

      <H2>Links</H2>
      <P>Links work with your router and can open in a new tab.</P>
      <Demo name="ui/components/menu/links">
        <Links />
      </Demo>

      <H2>Multiple triggers</H2>
      <P>Several buttons can open the same menu.</P>
      <Demo name="ui/components/menu/multiple-triggers">
        <MultipleTriggers />
      </Demo>

      <H2>Arrow</H2>
      <P>
        Raise <InlineCode>sideOffset</InlineCode> to make room for it.
      </P>
      <Demo name="ui/components/menu/arrow">
        <Arrow />
      </Demo>

      <H2>API</H2>
      <PropsTable
        part="Menu.Item"
        rows={[{ name: "color", type: '"neutral" | "danger"', default: '"neutral"' }]}
      />
      <PropsTable
        part="Menu.Positioner"
        rows={[
          { name: "align", type: '"start" | "center" | "end"', default: '"start"' },
          { name: "sideOffset", type: "number", default: "4" },
        ]}
      />
      <P>
        Plus everything from <A href="https://base-ui.com/react/components/menu">Base UI Menu</A>.
      </P>
    </>
  ),
} satisfies Article;
