import { Basic } from "@/content/ui/components/loader/basic";
import { Colors } from "@/content/ui/components/loader/colors";
import { Sizes } from "@/content/ui/components/loader/sizes";
import { Demo } from "@/components/book/demo";
import { PropsTable } from "@/components/book/props-table";
import { H2 } from "@arshad/ui/components/prose/heading";
import { P } from "@arshad/ui/components/prose/paragraph";
import type { Article } from "@/lib/content";

export const loader = {
  slug: "loader",
  title: "Loader",
  description: "Shows that something is on its way.",
  body: (
    <>
      <Demo name="ui/components/loader/basic">
        <Basic />
      </Demo>

      <H2>Sizes</H2>
      <Demo name="ui/components/loader/sizes">
        <Sizes />
      </Demo>

      <H2>Colors</H2>
      <Demo name="ui/components/loader/colors">
        <Colors />
      </Demo>

      <H2>API</H2>
      <PropsTable rows={[{ name: "aria-label", type: "string", default: '"Loading"' }]} />
      <P>Plus every SVG attribute.</P>
    </>
  ),
} satisfies Article;
