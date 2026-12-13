import { Icon } from "@/lib/icons";
import { pageMeta } from "@/lib/seo";
import { CtaBand, PageHero } from "@/components/ui";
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

function Perm({ v }) {
  if (v === "Y") return <span className="perm perm-y"><Icon name="check" className="icon icon-sm" /> Yes</span>;
  if (v === "V") return <span className="perm perm-v"><Icon name="eye" className="icon icon-sm" /> View</span>;
  if (v === "N") return <span className="perm perm-n"><Icon name="minus" className="icon icon-sm" /> No</span>;
  return <span className="perm perm-v">{v}</span>;
}

export default function RolesPage() {
  return (
    <>
      <PageHero
        title="Who it's for"
        lead="Everyone at your hostel uses Hostel Saathi in their own way. Pick a role to see what they can do."
        crumbs={[{ label: "Who it's for" }]}
      />
      <div className="container section">
        <RoleTabs roles={ROLES} guideTitles={guideTitles} />

        <section className="mt-40" aria-labelledby="who-can">
          <h2 id="who-can">Who can do what</h2>
          <p className="muted">Default rights for people who sign in.</p>
          <div className="table-wrap">
            <table>
              <caption className="sr-only">Default rights for each role</caption>
              <thead>
                <tr>
                  <th scope="col">Task</th>
                  <th scope="col">Owner</th>
                  <th scope="col">Manager</th>
                  <th scope="col">Accountant</th>
                  <th scope="col">Caretaker</th>
                </tr>
              </thead>
              <tbody>
                {PERMISSION_TABLE.map(([task, ...cells]) => (
                  <tr key={task}>
                    <th scope="row">{task}</th>
                    {cells.map((c, i) => <td key={i}><Perm v={c} /></td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="note note-blue">
            <Icon name="key" />
            <p>
              <span className="note-title">You decide the rights</span>
              The owner can change every role's rights in <strong>Roles & permissions</strong>. And each person works
              only in the hostels they are given — a manager of Hostel A never sees Hostel B.
            </p>
          </div>
        </section>
      </div>
      <CtaBand />
    </>
  );
}
