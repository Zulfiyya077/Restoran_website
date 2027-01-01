"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { ChevronRight, ArrowRight, Search, X } from "lucide-react";
import { useT } from "@/components/LanguageProvider";
import DrinkFX from "@/components/DrinkFX";
import {
  dishBlurb,
  dishesInCategory,
  drinkGroups,
  menuCategories,
  searchDishes,
  type MenuCategory,
} from "@/lib/menu";

const PAGE = 9;

export default function Menu() {
  const { t, locale } = useT();
  const [activeCategory, setActiveCategory] = useState<MenuCategory>("breakfast");
  const [drinkGroup, setDrinkGroup] = useState<string | null>(null);
  const [visibleCount, setVisibleCount] = useState(PAGE);
  const [query, setQuery] = useState("");

  const searching = query.trim().length > 0;

  const categoryItems = useMemo(
    () => dishesInCategory(activeCategory),
    [activeCategory],
  );

  const filteredItems = useMemo(() => {
    if (searching) return searchDishes(query);
    if (activeCategory !== "drinks" || !drinkGroup) return categoryItems;
    return categoryItems.filter((item) => item.group === drinkGroup);
  }, [activeCategory, categoryItems, drinkGroup, query, searching]);

  const itemsToDisplay = filteredItems.slice(0, visibleCount);
  const canShowMore = filteredItems.length > visibleCount;

  const selectCategory = (cat: MenuCategory) => {
    setActiveCategory(cat);
    setDrinkGroup(null);
    setQuery("");
    setVisibleCount(PAGE);
  };

  const onQueryChange = (value: string) => {
    setQuery(value);
    setVisibleCount(PAGE);
  };

  return (
    <section id="menu" className="py-24 px-6 md:px-12 bg-quzetti-green min-h-screen relative">
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-black/20 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <span className="text-quzetti-gold uppercase tracking-[0.5em] text-xs font-bold mb-4 block">
            {t("menu.eyebrow")}
          </span>
          <h2 className="text-4xl md:text-6xl font-serif font-bold gold-gradient mb-8">
            {t("menu.title")}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-quzetti-gold to-transparent mx-auto" />
        </div>

        <div className="max-w-xl mx-auto mb-10">
          <label htmlFor="menu-search" className="sr-only">
            {t("menu.searchLabel")}
          </label>
          <div className="relative">
            <Search
              className="absolute left-5 top-1/2 -translate-y-1/2 text-quzetti-gold/60 pointer-events-none"
              size={18}
              aria-hidden
            />
            <input
              id="menu-search"
              type="search"
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Escape") onQueryChange("");
              }}
              placeholder={t("menu.searchPh")}
              autoComplete="off"
              spellCheck={false}
              enterKeyHint="search"
              className="w-full appearance-none bg-white/5 border border-quzetti-gold/25 rounded-full pl-14 pr-14 py-3.5 text-white placeholder:text-white/35 focus:outline-none focus:border-quzetti-gold focus:shadow-[0_0_20px_rgba(203,178,106,0.15)] transition-all [&::-webkit-search-cancel-button]:hidden"
            />
            {searching && (
              <button
                type="button"
                onClick={() => onQueryChange("")}
                aria-label={t("menu.searchClear")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/50 hover:text-quzetti-gold p-1"
              >
                <X size={18} />
              </button>
            )}
          </div>
          {searching && (
            <p className="mt-3 text-center text-xs tracking-wide text-white/50">
              {t("menu.searchAll")}
              {filteredItems.length > 0
                ? ` · ${t("menu.searchCount", { n: String(filteredItems.length) })}`
                : ""}
            </p>
          )}
        </div>

        {!searching && (
        <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-8">
          {menuCategories.map((cat) => (
            <button
              key={cat}
              aria-pressed={activeCategory === cat}
              onClick={() => selectCategory(cat)}
              className={cn(
                "px-4 md:px-6 py-2.5 rounded-full border border-quzetti-gold/20 transition-all duration-500 text-xs md:text-sm font-medium whitespace-nowrap",
                activeCategory === cat
                  ? "bg-quzetti-gold text-quzetti-green font-bold shadow-[0_0_20px_rgba(203,178,106,0.3)]"
                  : "text-white/60 hover:text-white hover:border-quzetti-gold/50",
              )}
            >
              {t(`menu.cat.${cat}`)}
            </button>
          ))}
        </div>
        )}

        {activeCategory === "drinks" && !searching && (
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            <button
              type="button"
              aria-pressed={!drinkGroup}
              onClick={() => {
                setDrinkGroup(null);
                setVisibleCount(PAGE);
              }}
              className={cn(
                "px-3 py-1.5 rounded-full border text-[11px] md:text-xs tracking-wide",
                !drinkGroup
                  ? "border-quzetti-gold bg-quzetti-gold/15 text-quzetti-gold"
                  : "border-white/10 text-white/50 hover:text-white hover:border-quzetti-gold/40",
              )}
            >
              {t("menu.drinkAll")}
            </button>
            {drinkGroups.map((group) => (
              <button
                key={group}
                type="button"
                aria-pressed={drinkGroup === group}
                onClick={() => {
                  setDrinkGroup(group);
                  setVisibleCount(PAGE);
                }}
                className={cn(
                  "px-3 py-1.5 rounded-full border text-[11px] md:text-xs whitespace-nowrap",
                  drinkGroup === group
                    ? "border-quzetti-gold bg-quzetti-gold/15 text-quzetti-gold"
                    : "border-white/10 text-white/50 hover:text-white hover:border-quzetti-gold/40",
                )}
              >
                {group}
              </button>
            ))}
          </div>
        )}

        {activeCategory !== "drinks" && !searching && <div className="mb-8" />}

        {searching && filteredItems.length === 0 ? (
          <p className="text-center text-white/50 py-16 text-sm md:text-base">
            {t("menu.searchEmpty")}
          </p>
        ) : (
        <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {itemsToDisplay.map((item) => {
              const badge =
                item.category === "drinks" && item.group
                  ? item.group
                  : t(`menu.cat.${item.category}`);
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 1, y: 0 }}
                  className="w-full appearance-none glass rounded-[2rem] border border-quzetti-gold/10 hover:border-quzetti-gold/40 transition-all group overflow-hidden flex flex-col h-full shadow-xl text-left"
                >
                  <div className="relative h-64 w-full overflow-hidden">
                    <div className="absolute inset-0">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="(min-width: 1280px) 405px, (min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                        className="object-cover group-hover:scale-110 transition-transform duration-1000 ease-out"
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-quzetti-green via-transparent to-transparent opacity-40 group-hover:opacity-20 transition-opacity" />
                    <DrinkFX kind={item.fx} />
                    <div className="absolute top-4 right-6 max-w-[70%]">
                      <div className="bg-black/40 backdrop-blur-md border border-white/10 px-3 py-1 rounded-full text-[10px] text-quzetti-gold font-bold uppercase tracking-widest truncate">
                        {badge}
                      </div>
                    </div>
                  </div>

                  <div className="p-8 flex flex-col flex-grow relative">
                    <div className="flex justify-between items-start gap-4 mb-4">
                      <h3 className="text-xl md:text-2xl font-serif font-bold text-white group-hover:text-quzetti-gold transition-colors leading-tight break-words">
                        {item.name}
                      </h3>
                      <div className="flex flex-col items-end shrink-0">
                        <span className="text-quzetti-gold font-bold text-xl">{item.price}</span>
                        <span className="text-[10px] text-quzetti-gold/50 font-bold -mt-1 uppercase tracking-tighter">
                          AZN
                        </span>
                      </div>
                    </div>
                    <div className="w-full h-px bg-white/5 mb-6 group-hover:bg-quzetti-gold/20 transition-colors" />
                    <p className="text-white/40 text-sm leading-relaxed flex-grow italic group-hover:text-white/60 transition-colors line-clamp-4">
                      {dishBlurb(
                        item,
                        locale,
                        t(item.category === "drinks" ? "menu.drinkBlurb" : "menu.blurb"),
                      )}
                    </p>

                    <div className="mt-8 flex justify-end">
                      <motion.div
                        initial={{ opacity: 0, x: -10 }}
                        whileHover={{ opacity: 1, x: 0 }}
                        className="text-quzetti-gold flex items-center gap-2 text-[10px] font-bold tracking-[0.3em] uppercase"
                      >
                        {t("menu.more")} <ArrowRight size={14} />
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
        )}

        {canShowMore && (
          <div className="mt-20 text-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setVisibleCount((n) => n + PAGE)}
              className="px-8 md:px-12 py-5 bg-quzetti-gold text-quzetti-green font-black uppercase tracking-[0.2em] md:tracking-[0.4em] text-sm rounded-full shadow-[0_10px_40px_rgba(203,178,106,0.2)] hover:shadow-[0_15px_60px_rgba(203,178,106,0.4)] transition-all flex items-center gap-4 mx-auto"
            >
              {t("menu.full")}
              <ChevronRight size={20} />
            </motion.button>
          </div>
        )}
      </div>
    </section>
  );
}
