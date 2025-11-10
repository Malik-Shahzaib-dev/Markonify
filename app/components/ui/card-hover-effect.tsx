import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { FaCheckCircle } from "react-icons/fa";
export const HoverEffect = ({
  items,
  className,
}: {
  items: {
    title: string;
    line1: string;
    line2: string;
    line3: string;
    line4: string;
    line5: string;
    line6: string;
    link: string;
  }[];
  className?: string;
}) => {
  let [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div
      className={cn(
        "grid grid-cols-1 md:grid-cols-2  lg:grid-cols-3  py-10",
        className
      )}
    >
      {items.map((item, idx) => (
        <a
          href={item?.link}
          key={item?.link}
          className="relative group  block p-2 h-full w-full"
          onMouseEnter={() => setHoveredIndex(idx)}
          onMouseLeave={() => setHoveredIndex(null)}
        >
          <AnimatePresence>
            {hoveredIndex === idx && (
              <motion.span
                className="absolute inset-0 h-full w-full bg-cyan-400 dark:bg-gray-300/[0.8] block  rounded-3xl"
                layoutId="hoverBackground"
                initial={{ opacity: 0 }}
                animate={{
                  opacity: 1,
                  transition: { duration: 0.15 },
                }}
                exit={{
                  opacity: 0,
                  transition: { duration: 0.15, delay: 0.2 },
                }}
              />
            )}
          </AnimatePresence>
          <Card className="relative bg-gray-900 rounded-xl p-6 flex flex-col h-full overflow-hidden">
  {/* Title */}
  <CardTitle className="text-white text-2xl font-bold mb-4 relative z-10">
    {item.title}
  </CardTitle>

  {/* Top Divider */}
  <div className="border-t border-cyan-400 my-8 relative z-10"></div>
  <div className="border-t border-cyan-400 my-8 relative z-10"></div>

  {/* Features List */}
  <ul className="space-y-3 flex-grow relative z-10 gap-8 text-white">
  <li className="flex items-start gap-2">
    <FaCheckCircle className="mt-0.5 flex-shrink-0 text-cyan-400" />
    <p className="text-sm">{item.line1}</p>
  </li>
  <li className="flex items-start gap-2">
    <FaCheckCircle className="mt-0.5 flex-shrink-0  text-cyan-400" />
    <p className="text-sm">{item.line2}</p>
  </li>
  <li className="flex items-start gap-2">
    <FaCheckCircle className="mt-0.5 flex-shrink-0  text-cyan-400" />
    <p className="text-sm">{item.line3}</p>
  </li>
  <li className="flex items-start gap-2">
    <FaCheckCircle className="mt-0.5 flex-shrink-0  text-cyan-400" />
    <p className="text-sm">{item.line4}</p>
  </li>
  <li className="flex items-start gap-2">
    <FaCheckCircle className="mt-0.5 flex-shrink-0  text-cyan-400" />
    <p className="text-sm">{item.line5}</p>
  </li>
  <li className="flex items-start gap-2">
    <FaCheckCircle className="mt-0.5 flex-shrink-0  text-cyan-400" />
    <p className="text-sm">{item.line6}</p>
  </li>
</ul>

  {/* Bottom Divider */}
  <div className="border-t border-cyan-400 my-8 relative z-10"></div>

  {/* Button */}
  <button className="text-cyan-400 font-medium hover:text-cyan-300 transition-colors flex items-center gap-1 mt-4 self-start relative z-10">
    Purchase Now <span>→</span>
    
  </button>
</Card>
        </a>
      ))}
    </div>
  );
};

export const Card = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "rounded-2xl h-full w-full p-4 overflow-hidden bg-black border border-transparent dark:border-white/[0.2] group-hover:border-slate-700 relative z-20",
        className
      )}
    >
      <div className="relative z-50">
        <div className="p-4">{children}</div>
      </div>
    </div>
  );
};
export const CardTitle = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => {
  return (
    <h4 className={cn("text-zinc-100 font-bold tracking-wide mt-4", className)}>
      {children}
    </h4>
  );
};
export const CardDescription = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => {
  return (
    <p
      className={cn(
        "mt-8 text-zinc-400 tracking-wide leading-relaxed text-sm",
        className
      )}
    >
      {children}
    </p>
  );
};
