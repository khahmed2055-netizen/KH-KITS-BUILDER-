import Link from "next/link";
import { getCategories } from "@/lib/kitbuilder";
import { ArrowRight, FolderOpen, Sparkles } from "lucide-react";
import TiltCard from "@/components/TiltCard";
import Reveal from "@/components/Reveal";

export const dynamic = "force-dynamic";

function buildTree(
  categories: Awaited<ReturnType<typeof getCategories>>,
  parentId: number | null
) {
  return categories
    .filter((c) => c.parentId === parentId)
    .sort((a, b) => a.position - b.position || a.name.localeCompare(b.name));
}

function CategoryCard({
  category,
  depth,
  children,
}: {
  category: Awaited<ReturnType<typeof getCategories>>[number];
  depth: number;
  children?: React.ReactNode;
}) {
  return (
    <div className={`bg-[#0d1117] border border-white/10 rounded-2xl overflow-hidden kh-card-glow ${depth > 0 ? "ml-4 mt-3" : ""}`}>
      <div className="p-5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#00b4ff]/20 to-[#00e5ff]/10 flex items-center justify-center shrink-0">
            <FolderOpen className="h-5 w-5 text-[#00e5ff]" />
          </div>
          <div className="min-w-0">
            <h3 className="font-black text-white uppercase tracking-wide truncate" style={{ fontFamily: "var(--font-heading)" }}>{category.name}</h3>
            <p className="text-xs text-[#64748b] uppercase tracking-wider">/{category.urlSlug}</p>
          </div>
        </div>
        <Link
          href={`/kit-designer-pro/#/catalogue/${category.id}`}
          className="shrink-0 inline-flex items-center gap-1 text-sm font-black text-[#00e5ff] hover:text-white transition uppercase tracking-wider"
        >
          Design
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      {children && <div className="px-2 pb-2">{children}</div>}
    </div>
  );
}

function CategoryList({
  categories,
  parentId,
  depth = 0,
}: {
  categories: Awaited<ReturnType<typeof getCategories>>;
  parentId: number | null;
  depth?: number;
}) {
  const items = buildTree(categories, parentId);
  if (items.length === 0) return null;

  return (
    <>
      {items.map((category) => (
        <CategoryCard key={category.id} category={category} depth={depth}>
          <CategoryList categories={categories} parentId={category.id} depth={depth + 1} />
        </CategoryCard>
      ))}
    </>
  );
}

export default async function CategoriesPage() {
  let categories: Awaited<ReturnType<typeof getCategories>> = [];
  try {
    categories = await getCategories();
  } catch {
    categories = [];
  }

  const roots = categories.filter(
    (c) => c.parentId === null || categories.every((p) => p.id !== c.parentId)
  );

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pt-28">
      <Reveal>
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#00b4ff]/30 bg-[#00b4ff]/10 text-[#00e5ff] text-xs font-black uppercase tracking-[0.2em] mb-5">
            <Sparkles className="h-3.5 w-3.5" />
            Full Catalogue
          </div>
          <h1 className="text-4xl md:text-6xl font-black uppercase text-white mb-3" style={{ fontFamily: "var(--font-heading)" }}>
            Product Categories
          </h1>
          <p className="text-[#94a3b8] max-w-2xl mx-auto">
            Browse every product category available in KH Kit Builder. Click any
            category to open the full customizer.
          </p>
        </div>
      </Reveal>

      {categories.length > 0 ? (
        <div className="space-y-4">
          {roots.map((root, i) => (
            <Reveal key={root.id} delay={i * 80}>
              <TiltCard glare={false}>
                <CategoryCard category={root} depth={0}>
                  <CategoryList categories={categories} parentId={root.id} depth={1} />
                </CategoryCard>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      ) : (
        <div className="p-12 bg-[#0d1117] rounded-2xl border border-white/10 text-center">
          <p className="text-[#94a3b8]">Categories could not be loaded. Please try opening the Kit Designer.</p>
          <Link href="/kit-designer-pro" className="inline-block mt-4 text-[#00e5ff] font-bold hover:underline uppercase tracking-wider">
            Open Kit Designer
          </Link>
        </div>
      )}
    </div>
  );
}
