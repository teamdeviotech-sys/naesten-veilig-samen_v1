import { createFileRoute } from "@tanstack/react-router";

import { AboutStoryPage } from "@/components/site/AboutStoryPage";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/over-ons")({
  head: () =>
    seo({
      title: "Over Naesten | Ons verhaal",
      description:
        "Naesten ontstond nadat de oprichter meerdere keren de administratie van een overleden familielid moest afhandelen. Lees het verhaal achter de digitale kluis.",
      path: "/over-ons",
      crumbs: [{ label: "Over Naesten", path: "/over-ons" }],
    }),
  component: AboutStoryPage,
});