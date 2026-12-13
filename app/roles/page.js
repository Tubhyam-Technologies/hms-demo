import { Icon } from "@/lib/icons";
import { pageMeta } from "@/lib/seo";
import { wrap } from "@/lib/styles";
import { CtaBand, Note, PageHero } from "@/components/ui";
import RoleTabs from "@/components/RoleTabs";
import { PERMISSION_TABLE, ROLES } from "@/content/roles";
import { GUIDES } from "@/content/guides";

export const metadata = pageMeta({
  title: "Who it's for — owners, managers, accountants, caretakers",
  description:
    "What each person does in Hostel Saathi: owner and partners, hostel manager, accountant, caretaker, staff without sign-in, students and tiffin customers. Who can do what.",
  path: "/roles/",
});

const guideTitles = Object.fromEntries(GUIDES.map((g) => [g.slug, g.title]));

const PERM = { Y: ["check", "Yes", "font-semibold text-good"], V: ["eye", "View", "text-brand"], N: ["minus", "No", "text-body/80"] };
function Perm({ v }) {
  const [icon, label, cls] = PERM[v] || [null, v, "text-brand"];
  return <span className={`inline-flex items-center gap-1.5 whitespace-nowrap ${cls}`}>{icon && <Icon name={icon} className="size-5" />} {label}</span>;
}

export default function RolesPage() {
  return (
    <>
      <PageHero
        title="Who it's for"
        lead="Everyone at your hostel uses Hostel Saathi in their own way. Pick a role to see what they can do."
        crumbs={[{ label: "Who it's for" }]}
      />
      <div className={`${wrap} py-10 md:py-16`}>
        <RoleTabs roles={ROLES} guideTitles={guideTitles} />

        <section className="pt-16 md:pt-28" aria-labelledby="who-can">
          <h2 id="who-can" className="h-section">Who can do what</h2>
          <p className="mt-3 mb-8 text-lg">Default rights for people who sign in.</p>
          <div data-clip className="overflow-x-auto" tabIndex={0} role="region" aria-labelledby="who-can">
            <table className="w-full min-w-[680px] text-left">
              <caption className="sr-only">Default rights for each role</caption>
              <thead className="border-b-2 border-ink text-ink">
                <tr>{["Task", "Owner", "Manager", "Accountant", "Caretaker"].map((h) => <th key={h} scope="col" className="py-3 pr-4 text-lg font-semibold">{h}</th>)}</tr>
              </thead>
              <tbody>
                {PERMISSION_TABLE.map(([task, ...cells]) => (
                  <tr key={task} className="border-b border-line transition-colors hover:bg-mist">
                    <th scope="row" className="py-3.5 pr-4 font-medium text-ink">{task}</th>
                    {cells.map((c, i) => <td key={i} className="py-3.5 pr-4"><Perm v={c} /></td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Note icon="key" title="You decide the rights" className="mt-8">
            The owner can change every role's rights in <strong>Roles & permissions</strong>. And each person works only in
            the hostels they are given. A manager of Hostel A never sees Hostel B.
          </Note>
        </section>
      </div>
      <CtaBand />
    </>
  );
}
