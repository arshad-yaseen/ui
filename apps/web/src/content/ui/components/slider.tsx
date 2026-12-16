import { Basic } from "@/content/ui/components/slider/basic";
import { Variants } from "@/content/ui/components/slider/variants";
import { Sizes } from "@/content/ui/components/slider/sizes";
import { Rounded } from "@/content/ui/components/slider/rounded";
import { Range } from "@/content/ui/components/slider/range";
import { Steps } from "@/content/ui/components/slider/steps";
import { Vertical } from "@/content/ui/components/slider/vertical";
import { Controlled } from "@/content/ui/components/slider/controlled";
import { Disabled } from "@/content/ui/components/slider/disabled";
import { Invalid } from "@/content/ui/components/slider/invalid";
import { Demo } from "@/components/book/demo";
import { PropsTable } from "@/components/book/props-table";
import { A } from "@arshad/ui/components/prose/anchor";
import { H2, H3 } from "@arshad/ui/components/prose/heading";
import { InlineCode } from "@arshad/ui/components/prose/inline-code";
import { P } from "@arshad/ui/components/prose/paragraph";
import type { Article } from "@/lib/content";

export const slider = {
  slug: "slider",
  title: "Slider",
  description: "Choose a value or a range along a track.",
  body: (
    <>
      <Demo name="ui/components/slider/basic">
        <Basic />
      </Demo>

      <H2>Variants</H2>
      <P>Two variants, a line and a fill.</P>
      <Demo name="ui/components/slider/variants">
        <Variants />
      </Demo>

      <H2>Sizes</H2>
      <P>Three sizes to fit different layouts.</P>
      <Demo name="ui/components/slider/sizes">
        <Sizes />
      </Demo>

      <H2>Rounded</H2>
      <P>Round the track and the thumb of a line.</P>
      <Demo name="ui/components/slider/rounded">
        <Rounded />
      </Demo>

      <H2>Range</H2>
      <P>Select a range with two thumbs.</P>
      <Demo name="ui/components/slider/range">
        <Range />
      </Demo>

      <H2>Steps</H2>
      <P>Snap the value to fixed steps.</P>
      <Demo name="ui/components/slider/steps">
        <Steps />
      </Demo>

      <H2>Vertical</H2>
      <P>Lay the slider out vertically.</P>
      <Demo name="ui/components/slider/vertical">
        <Vertical />
      </Demo>

      <H2>Controlled</H2>
      <P>Control the value from your own state.</P>
      <Demo name="ui/components/slider/controlled">
        <Controlled />
      </Demo>

      <H2>Disabled</H2>
      <P>Prevent interaction with the slider.</P>
      <Demo name="ui/components/slider/disabled">
        <Disabled />
      </Demo>

      <H2>Invalid</H2>
      <P>Shows an error state when the value is invalid.</P>
      <Demo name="ui/components/slider/invalid">
        <Invalid />
      </Demo>

      <H2>API</H2>

      <H3>
        <InlineCode>Slider.Root</InlineCode>
      </H3>
      <PropsTable
        rows={[
          { name: "variant", type: '"line" | "fill"', default: '"line"' },
          { name: "size", type: '"sm" | "md" | "lg"', default: '"md"' },
          {
            name: "thumbAlignment",
            type: '"center" | "edge" | "edge-client-only"',
            default: '"edge"',
          },
        ]}
      />
      <P>
        Plus everything from{" "}
        <A href="https://base-ui.com/react/components/slider">Base UI Slider</A>.
      </P>
    </>
  ),
} satisfies Article;
