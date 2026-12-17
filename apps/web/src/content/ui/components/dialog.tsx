import { Basic } from "@/content/ui/components/dialog/basic";
import { WithForm } from "@/content/ui/components/dialog/with-form";
import { Scrollable } from "@/content/ui/components/dialog/scrollable";
import { Nested } from "@/content/ui/components/dialog/nested";
import { Demo } from "@/components/book/demo";
import { A } from "@arshad/ui/components/prose/anchor";
import { H2 } from "@arshad/ui/components/prose/heading";
import { InlineCode } from "@arshad/ui/components/prose/inline-code";
import { P } from "@arshad/ui/components/prose/paragraph";
import type { Article } from "@/lib/content";

export const dialog = {
  slug: "dialog",
  title: "Dialog",
  description: "A popup that opens on top of the page.",
  body: (
    <>
      <Demo name="ui/components/dialog/basic">
        <Basic />
      </Demo>

      <H2>With form</H2>
      <Demo name="ui/components/dialog/with-form">
        <WithForm />
      </Demo>

      <H2>Scrollable</H2>
      <P>Only the body scrolls. The header and footer stay in place.</P>
      <Demo name="ui/components/dialog/scrollable">
        <Scrollable />
      </Demo>

      <H2>Nested</H2>
      <Demo name="ui/components/dialog/nested">
        <Nested />
      </Demo>

      <H2>API</H2>
      <P>
        Everything from <A href="https://base-ui.com/react/components/dialog">Base UI Dialog</A>,
        plus <InlineCode>Dialog.Header</InlineCode>, <InlineCode>Dialog.Body</InlineCode>, and{" "}
        <InlineCode>Dialog.Footer</InlineCode>.
      </P>
    </>
  ),
} satisfies Article;
