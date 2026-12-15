import React from 'react';
import Image from '../atoms/Image.jsx';
import Badge from '../atoms/Badge.jsx';

export default function DishCard({ dish }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-sand bg-cream shadow-card transition-all duration-300 hover:shadow-editorial">
      <Image
        image={dish.image}
        aspectClass="aspect-[4/3]"
        imgClassName="transition-transform duration-700 group-hover:scale-105"
      />
      <div className="flex flex-1 flex-col gap-2.5 p-5">
        {dish.tags?.length > 0 ? (
          <div className="flex flex-wrap gap-1.5">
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
              >
                {tag}
              </Badge>
            ))}
          </div>
        ) : null}

        <h3 className="font-serif text-2xl font-medium text-espresso">{dish.name}</h3>
        <p className="text-sm leading-relaxed text-mocha">{dish.description}</p>
      </div>
    </article>
  );
}
