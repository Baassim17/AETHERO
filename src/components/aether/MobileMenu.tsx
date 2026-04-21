"use client";

import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { MOBILE_NAV_ITEMS } from "@/lib/constants";
import { Icons } from "./icons";

interface MobileMenuProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  triggerRef?: React.RefObject<HTMLButtonElement | null>;
}

export default function MobileMenu({ isOpen, setIsOpen, triggerRef }: MobileMenuProps) {
  return (
    <div
      className={cn(
        "fixed inset-0 bg-background z-[10002] transition-transform duration-500 ease-in-out transform flex flex-col justify-center px-8",
        isOpen ? "translate-x-0" : "translate-x-full"
      )}
    >
      <div className="flex flex-col space-y-8">
        {MOBILE_NAV_ITEMS.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            onClick={() => setIsOpen(false)}
            className="aether-h3 hover:text-primary transition-colors"
          >
            {item.name}
          </Link>
        ))}
        <Link
          href="/demo"
          onClick={() => setIsOpen(false)}
          className="aether-btn-primary mt-8 self-start"
        >
          Request Demo
        </Link>
      </div>

      <div className="absolute bottom-12 left-8 flex space-x-6 text-muted-foreground">
        <Icons.twitter className="hover:text-primary transition-colors cursor-pointer" />
        <Icons.linkedin className="hover:text-primary transition-colors cursor-pointer" />
        <Icons.github className="hover:text-primary transition-colors cursor-pointer" />
      </div>
    </div>
  );
}

