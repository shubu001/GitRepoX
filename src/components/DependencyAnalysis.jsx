import { Package, Boxes, Code2 } from 'lucide-react';

export default function DependencyAnalysis({ dependencies }) {
  if (!dependencies?.detected) return null;

  const production = dependencies.production || [];
  const development = dependencies.development || [];

  const PackageList = ({ title, items, type }) => (
    <div className="min-w-0">
      <div className="mb-3 flex items-center justify-between">
        <h4 className="text-sm font-semibold text-white">{title}</h4>
        <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-white/50">
          {items.length}
        </span>
      </div>

      {items.length === 0 ? (
        <p className="text-sm text-white/35">No packages detected.</p>
      ) : (
        <div className="space-y-2">
          {items.map((item) => (
            <div
              key={`${type}-${item.name}`}
              className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.06] bg-white/[0.025] px-3 py-2.5"
            >
              <span className="min-w-0 truncate text-sm text-white/80">
                {item.name}
              </span>
              <span className="shrink-0 font-mono text-xs text-neon/80">
                {item.version}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <section className="rounded-2xl border border-white/10 bg-black/30 p-5 sm:p-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="rounded-xl border border-neon/20 bg-neon/10 p-2.5">
            <Package className="h-5 w-5 text-neon" />
          </div>
          <div>
            <h3 className="font-display text-lg font-semibold text-white">
              Dependency Analysis
            </h3>
            <p className="text-xs text-white/40">
              Packages detected from repository configuration
            </p>
          </div>
        </div>

        <span className="rounded-full border border-white/10 px-3 py-1 font-mono text-xs text-white/50">
          {dependencies.ecosystem}
        </span>
      </div>

      <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-4">
          <Boxes className="mb-3 h-4 w-4 text-neon" />
          <p className="font-display text-2xl font-semibold text-white">
            {dependencies.total}
          </p>
          <p className="mt-1 text-xs text-white/40">Total dependencies</p>
        </div>

        <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-4">
          <Package className="mb-3 h-4 w-4 text-emerald-400" />
          <p className="font-display text-2xl font-semibold text-white">
            {production.length}
          </p>
          <p className="mt-1 text-xs text-white/40">Production</p>
        </div>

        <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-4">
          <Code2 className="mb-3 h-4 w-4 text-blue-400" />
          <p className="font-display text-2xl font-semibold text-white">
            {development.length}
          </p>
          <p className="mt-1 text-xs text-white/40">Development</p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <PackageList
          title="Production Dependencies"
          items={production}
          type="production"
        />
        <PackageList
          title="Development Dependencies"
          items={development}
          type="development"
        />
      </div>
    </section>
  );
}