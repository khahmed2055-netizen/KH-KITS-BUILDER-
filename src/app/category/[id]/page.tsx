import Link from "next/link";
import { notFound } from "next/navigation";
import { getCategories, getProducts } from "@/lib/kitbuilder";
import { ArrowLeft, ArrowRight, Shirt, Sparkles } from "lucide-react";
import TiltCard from "@/components/TiltCard";
import Reveal from "@/components/Reveal";

export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function CategoryDetailPage({ params }: Props) {
  const { id } = await params;
  const categoryId = Number(id);
  if (Number.isNaN(categoryId)) notFound();

  let categories: Awaited<ReturnType<typeof getCategories>> = [];
  let products: Awaited<ReturnType<typeof getProducts>> = [];
  try {
    [categories, products] = await Promise.all([getCategories(), getProducts(categoryId)]);
  } catch {
    notFound();
  }

  const category = categories.find((c) => c.id === categoryId);
  if (!category) notFound();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pt-28">
      <Link
        href="/categories"
        className="inline-flex items-center gap-1 text-sm text-[#94a3b8] hover:text-[#00e5ff] mb-6 transition uppercase tracking-wider font-semibold"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to categories
      </Link>

      <Reveal>
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#00b4ff]/30 bg-[#00b4ff]/10 text-[#00e5ff] text-xs font-black uppercase tracking-[0.2em] mb-4">
            <Sparkles className="h-3.5 w-3.5" />
            {category.urlSlug}
          </div>
          <h1 className="text-4xl md:text-6xl font-black uppercase text-white mb-2" style={{ fontFamily: "var(--font-heading)" }}>
            {category.name}
          </h1>
          <p className="text-[#94a3b8] max-w-2xl">
            Choose a product to customize with full front, back, sleeve and 3D controls.
          </p>
        </div>
      </Reveal>

      {products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product, i) => (
            <Reveal key={product.id} delay={i * 80}>
              <TiltCard className="h-full">
                <Link
                  href={`/kit-designer-pro/#/product?productId=${product.id}`}
                  className="group h-full bg-[#0d1117] border border-white/10 rounded-2xl p-6 kh-card-glow transition flex flex-col"
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#00b4ff]/20 to-[#00e5ff]/10 flex items-center justify-center shrink-0">
                      <Shirt className="h-6 w-6 text-[#00e5ff]" />
                    </div>
                    <h3 className="font-black text-white group-hover:text-[#00e5ff] transition line-clamp-2 uppercase tracking-wide" style={{ fontFamily: "var(--font-heading)" }}>
                      {product.name}
                    </h3>
                  </div>
                  <p className="text-sm text-[#64748b] mb-5 flex-1 uppercase tracking-wider">{product.categoryName}</p>
                  <span className="inline-flex items-center gap-1 text-sm font-black text-[#00e5ff] group-hover:text-white transition uppercase tracking-wider">
                    Customize
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition" />
                  </span>
                </Link>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      ) : (
        <div className="p-12 bg-[#0d1117] rounded-2xl border border-white/10 text-center">
          <p className="text-[#94a3b8]">No products found in this category.</p>
          <Link href="/kit-designer-pro" className="inline-block mt-4 text-[#00e5ff] font-bold hover:underline uppercase tracking-wider">
            Open Kit Designer
          </Link>
        </div>
      )}
    </div>
  );
}
