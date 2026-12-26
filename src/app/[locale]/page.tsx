import { Suspense } from "react";
import { Visualizer } from "@/components/Visualizer";
import { hierarchyOccupations, loadCatalog, visualOccupations } from "@/lib/catalog";
import { loadCuratedProfiles } from "@/lib/curated";
import { publicProfile } from "@/lib/curated-view";

export default async function HomePage() {
  const catalog = loadCatalog();
  const curatedProfiles = loadCuratedProfiles().map(publicProfile);
  const occupations = visualOccupations(catalog.occupations);
  const hierarchy = hierarchyOccupations(catalog.occupations);
  const groupMap = new Map<string, string>();
  for (const row of occupations) {
    groupMap.set(row.majorGroupCode, row.majorGroupName);
  }
  const groups = [...groupMap.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([code, name]) => ({ code, name }));

  return (
    <Suspense fallback={<p>Ladataan näkymää…</p>}>
      <Visualizer
        occupations={occupations}
        groups={groups}
        hierarchy={hierarchy}
        catalog={catalog.occupations}
        curatedProfiles={curatedProfiles}
      />
    </Suspense>
  );
}
