import React from 'react';
import { resolveTechIcon } from '../../../config/techIcons';

interface MarqueeProps {
  items: string[];
}

const MarqueeRow: React.FC<{ items: string[]; keyPrefix: string }> = ({ items, keyPrefix }) => (
  <div className="flex items-center gap-8 px-4 text-2xl md:text-4xl font-bold tracking-tight">
    {items.map((item, index) => {
      const iconSrc = resolveTechIcon(item);
      return (
        <React.Fragment key={`${keyPrefix}-${index}`}>
          <span className="inline-flex items-center gap-3">
            {iconSrc && (
              <img
                src={iconSrc}
                alt={item}
                className="w-7 h-7 md:w-9 md:h-9 object-contain shrink-0"
              />
            )}
            <span>{item.toUpperCase()}</span>
          </span>
          <span className="text-white/20">◆</span>
        </React.Fragment>
      );
    })}
  </div>
);

export const Marquee: React.FC<MarqueeProps> = ({ items }) => {
  return (
    <div className="border-y border-white/10 py-6 overflow-hidden bg-black relative">
      <div className="flex whitespace-nowrap marquee-track">
        <MarqueeRow items={items} keyPrefix="a" />
        <MarqueeRow items={items} keyPrefix="b" />
      </div>
    </div>
  );
};

export default Marquee;
