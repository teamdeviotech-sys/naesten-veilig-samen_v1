import { RegisterButton } from "@/components/site/Actions";

/** Compact registration prompt for use inside articles and supporting pages. */
export function InlineCta({ location, title, text }: { location: string; title: string; text: string }) {
  return (
    <aside className="grid items-center gap-6 rounded-lg bg-sage p-7 sm:grid-cols-[1fr_auto] sm:p-9">
      <div>
        <p className="font-serif text-3xl text-forest">{title}</p>
        <p className="mt-2 text-forest/85">{text}</p>
      </div>
      <RegisterButton location={location} size="md" />
    </aside>
  );
}
