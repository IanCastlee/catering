import React, { useState } from 'react';
import { Eye, EyeOff, Info } from 'lucide-react';
import { menu, packages } from '../../../data/dummyData.js';
import Badge from '../../atoms/Badge.jsx';

/**
 * Mobile catalog overview for toggling package visibility in demo mode and inspecting menu items.
 */
export default function AdminCatalogPreview({
  packageList = packages,
  menuCategories = menu,
  hiddenPackageSlugs = [],
  onTogglePackage,
}) {
  const [subTab, setSubTab] = useState('packages');

  return (
    <div className="space-y-5">
      <div className="inline-flex rounded-full border border-sand bg-cream p-1">
        <button
          type="button"
          onClick={() => setSubTab('packages')}
          className={`rounded-full px-5 py-2 text-xs font-medium transition-colors ${
            subTab === 'packages' ? 'bg-espresso text-cream' : 'text-mocha'
          }`}
        >
          Packages ({packageList.length})
        </button>
        <button
          type="button"
          onClick={() => setSubTab('menu')}
          className={`rounded-full px-5 py-2 text-xs font-medium transition-colors ${
            subTab === 'menu' ? 'bg-espresso text-cream' : 'text-mocha'
          }`}
        >
          Menu Categories ({menuCategories.length})
        </button>
      </div>

      <div className="flex items-start gap-2.5 rounded-2xl border border-champagne/40 bg-linen/70 p-4 text-xs leading-relaxed text-mocha">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" aria-hidden="true" />
        <p>
          All packages and dishes load from <code className="font-mono text-espresso">src/data/dummyData.js</code>.
          Toggles below preview how an admin catalog switch will work once your backend is connected.
        </p>
      </div>

      {subTab === 'packages' ? (
        <div className="space-y-3">
          {packageList.map((pkg) => {
            const isHidden = hiddenPackageSlugs.includes(pkg.slug);
            return (
              <div
                key={pkg.slug}
                className={`flex items-center justify-between gap-4 rounded-2xl border p-4 transition-opacity ${
                  isHidden
                    ? 'border-sand/70 bg-linen/50 opacity-70'
                    : 'border-sand bg-cream shadow-card'
                }`}
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <Badge tone={isHidden ? 'neutral' : 'sage'}>
                      {isHidden ? 'Hidden (Demo)' : 'Active'}
                    </Badge>
                    <span className="text-xs text-muted">{pkg.guestRange}</span>
                  </div>
                  <h3 className="truncate font-serif text-xl font-medium text-espresso">
                    {pkg.name}
                  </h3>
                  <p className="truncate text-xs text-mocha">{pkg.price}</p>
                </div>

                <button
                  type="button"
                  onClick={() => onTogglePackage(pkg.slug)}
                  aria-pressed={!isHidden}
                  className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full border border-sand bg-linen px-3.5 text-xs font-medium text-espresso hover:border-terracotta"
                >
                  {isHidden ? (
                    <>
                      <Eye className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
                      Show
                    </>
                  ) : (
                    <>
                      <EyeOff className="h-3.5 w-3.5 text-mocha" aria-hidden="true" />
                      Hide
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="space-y-4">
          {menuCategories.map((category) => (
            <div
              key={category.slug}
              className="rounded-2xl border border-sand bg-cream p-4 shadow-card"
            >
              <div className="flex items-center justify-between border-b border-sand pb-2.5">
                <h3 className="font-serif text-xl font-medium text-espresso">
                  {category.title}
                </h3>
                <Badge tone="neutral">{category.items.length} dishes</Badge>
              </div>
              <ul className="mt-2.5 divide-y divide-sand/60 text-sm">
                {category.items.map((dish) => (
                  <li key={dish.id} className="flex items-center justify-between gap-2 py-2">
                    <span className="font-medium text-espresso">{dish.name}</span>
                    {dish.tags?.length ? (
                      <Badge tone="terracotta">{dish.tags[0]}</Badge>
                    ) : null}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
