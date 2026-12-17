import { avatar } from "@/content/ui/components/avatar";
import { badge } from "@/content/ui/components/badge";
import { button } from "@/content/ui/components/button";
import { checkbox } from "@/content/ui/components/checkbox";
import { dialog } from "@/content/ui/components/dialog";
import { field } from "@/content/ui/components/field";
import { fieldset } from "@/content/ui/components/fieldset";
import { form } from "@/content/ui/components/form";
import { input } from "@/content/ui/components/input";
import { loaders } from "@/content/ui/components/loaders";
import { menu } from "@/content/ui/components/menu";
import { radio } from "@/content/ui/components/radio";
import { select } from "@/content/ui/components/select";
import { slider } from "@/content/ui/components/slider";
import { switchArticle } from "@/content/ui/components/switch";
import { tabs } from "@/content/ui/components/tabs";
import { textarea } from "@/content/ui/components/textarea";
import type { Section } from "@/lib/content";

export const components: Section = {
  slug: "components",
  title: "Components",
  articles: [
    button,
    input,
    textarea,
    select,
    checkbox,
    radio,
    switchArticle,
    slider,
    field,
    fieldset,
    form,
    dialog,
    menu,
    tabs,
    avatar,
    badge,
    loaders,
  ],
};
