"use client";

import { useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import DefaultSearchDialog from "fumadocs-ui/components/dialog/search-default";
import type { SharedProps } from "fumadocs-ui/components/dialog/search";
import { Popover, PopoverClose, PopoverContent, PopoverTrigger } from "fumadocs-ui/components/ui/popover";
import { buttonVariants } from "fumadocs-ui/components/ui/button";

const filters = [
  { name: "All", value: undefined },
  { name: "Epson", value: "epson", description: "Only results about Epson" },
  { name: "HaptX Glove", value: "haptx", description: "Only results about HaptX Glove" },
  {
    name: "Artus Lite & HaptX Glove",
    value: "artus-lite-hand",
    description: "Only results about Artus Lite & HaptX Glove",
  },
];

export const SearchDialog = (props: SharedProps) => {
  const [tag, setTag] = useState<string>();

  return (
    <DefaultSearchDialog
      {...props}
      defaultTag={tag}
      footer={
        <Popover>
          <PopoverTrigger
            className={buttonVariants({
              size: "sm",
              variant: "ghost",
            })}
            aria-label="Filter documentation"
          >
            <span className="text-fd-muted-foreground">Filter</span>
            {filters.find((filter) => filter.value === tag)?.name}
            <ChevronDown className="size-3 text-fd-muted-foreground" />
          </PopoverTrigger>
          <PopoverContent align="start" className="w-72 p-1">
            {filters.map((filter) => (
              <PopoverClose
                key={filter.name}
                onClick={() => setTag(filter.value)}
                aria-pressed={tag === filter.value}
                className="flex w-full flex-col gap-1 rounded-lg px-3 py-2 text-start hover:bg-fd-accent focus-visible:bg-fd-accent focus-visible:outline-2 focus-visible:outline-fd-ring aria-pressed:bg-fd-accent aria-pressed:text-fd-accent-foreground"
              >
                <span>{filter.name}</span>
                <span className="text-xs text-fd-muted-foreground">{filter.description}</span>
              </PopoverClose>
            ))}
          </PopoverContent>
        </Popover>
      }
    />
  );
};
