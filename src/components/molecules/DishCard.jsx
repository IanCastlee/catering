import React from 'react';
import Image from '../atoms/Image.jsx';
import Badge from '../atoms/Badge.jsx';

export default function DishCard({ dish }) {
  return (
    <article className="group flex flex-row items-center gap-3.5 overflow-hidden rounded-2xl border border-sand bg-cream p-2.5 shadow-card transition-all duration-300 hover:shadow-editorial sm:h-full sm:flex-col sm:items-stretch sm:gap-0 sm:p-0">
      <Image
        image={dish.image}
        aspectClass="h-24 w-24 shrink-0 rounded-xl sm:h-auto sm:w-full sm:rounded-none sm:aspect-[4/3]"
        imgClassName="transition-transform duration-700 group-hover:scale-105"
      />
      <div className="flex min-w-0 flex-1 flex-col justify-center gap-1.5 py-0.5 pr-1 sm:justify-start sm:gap-2.5 sm:p-5">
        <h3 className="font-serif text-lg font-medium leading-snug text-espresso sm:order-2 sm:text-2xl">
          {dish.name}
        </h3>

        {dish.tags?.length > 0 ? (
          <div className="flex flex-wrap gap-1.5 sm:order-1">
            {dish.tags.map((tag) => (
              <Badge
                key={tag}
                tone={
                  tag === 'Vegetarian'
                    ? 'sage'
                    : tag === 'Spicy'
                      ? 'terracotta'
                      : 'champagne'
                }
                className="px-2 py-0.5 text-[10px] sm:px-3 sm:py-1 sm:text-xs"
              >
                {tag}
              </Badge>
            ))}
          </div>
        ) : null}

        <p className="hidden text-sm leading-relaxed text-mocha sm:order-3 sm:block">
          {dish.description}
        </p>
      </div>
    </article>
  );
}
