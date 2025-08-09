"use client";
import React, { useState } from "react";
import { HoveredLink, Menu, MenuItem, ProductItem } from "../ui/navbar-menu";
import { cn } from "../../../../lib/utils";
import Link from "next/link";

export function NavbarDemo() {
  return (
    <div className="relative  w-full flex items-center justify-center">
      <Navbar className="top-2" />
    </div>
  );
}

function Navbar({ className }) {
  const [active, setActive] = useState(null);

  return (
    <div className={cn("fixed top-0 inset-x-0 z-50 bg-white shadow-md", className)}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Left: PRIDaLLY brand name */}
          <div className="flex-shrink-0 text-xl font-bold text-purple-600">
            <Link href="/">PRIDaLLY</Link>
          </div>

          {/* Center: Menu Items */}
          <div className="hidden md:flex space-x-6">
            <Menu setActive={setActive}>
              <MenuItem setActive={setActive} active={active} item="Services">
                <div className="text-sm grid grid-cols-2 gap-10 p-4">
                  <ProductItem
                    title="Physical Health"
                    href="/physicalH"
                    src="/ph.png"
                    description="Track, improve, and stay in tune with your body’s needs."
                  />
                  <ProductItem
                    title="Mental Health"
                    href="/mentalH"
                    src="/mh.png"
                    description="Support your emotional well-being with tools that care."
                  />
                  <ProductItem
                    title="Social Health"
                    href="/socialH"
                    src="/sh.png"
                    description="Build connections, foster belonging, and grow together."
                  />
                  <ProductItem
                    title="Sexual Health"
                    href="/sexualH"
                    src="/sxh.png"
                    description="Explore, protect, and understand your sexual wellness."
                  />
                </div>
              </MenuItem>
              <MenuItem setActive={setActive} active={active} item="Info">
                <div className="flex flex-col space-y-4 text-sm">
                  <HoveredLink href="/hobby">About Company</HoveredLink>
                  <HoveredLink href="/individual">About LGBTQAI+</HoveredLink>
                  <HoveredLink href="/team">Founders</HoveredLink>
                </div>
              </MenuItem>
            </Menu>
          </div>

          {/* Right: Sign In / Sign Up */}
          <div className="flex space-x-4">
            <Link href="/signin" className="text-sm text-gray-700 hover:text-purple-600">Sign In</Link>
            <Link href="/signup" className="text-sm text-white bg-purple-600 px-4 py-1 rounded-md hover:bg-purple-700">
              Sign Up
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}
