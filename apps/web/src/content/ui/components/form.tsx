import { Basic } from "@/content/ui/components/form/basic";
import { Settings } from "@/content/ui/components/form/settings";
import { ServerErrors } from "@/content/ui/components/form/server-errors";
import { Demo } from "@/components/book/demo";
import { A } from "@arshad/ui/components/prose/anchor";
import { H2 } from "@arshad/ui/components/prose/heading";
import { InlineCode } from "@arshad/ui/components/prose/inline-code";
import { P } from "@arshad/ui/components/prose/paragraph";
import type { Article } from "@/lib/content";

export const form = {
  slug: "form",
  title: "Form",
  description: "Validates its fields and submits their values.",
  body: (
    <>
      <Demo name="ui/components/form/basic">
        <Basic />
      </Demo>

      <H2>Settings</H2>
      <Demo name="ui/components/form/settings">
        <Settings />
      </Demo>

      <H2>Server errors</H2>
      <P>
        Pass <InlineCode>errors</InlineCode> by field name.
      </P>
      <Demo name="ui/components/form/server-errors">
        <ServerErrors />
      </Demo>

      <H2>API</H2>
      <P>
        Everything from <A href="https://base-ui.com/react/components/form">Base UI Form</A>.
      </P>
    </>
  ),
} satisfies Article;
