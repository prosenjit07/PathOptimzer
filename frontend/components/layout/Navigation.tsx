"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useTransform } from "framer-motion";
import { Menu, FileText, Mail, HelpCircle, Home } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet";
import { spring } from "@/lib/motion";

const navItems = [
  { name: "Home", href: "/", icon: Home },
  { name: "Resume Templates", href: "/resume-templates", icon: FileText },
  { name: "Cover Letter", href: "/cover-letter", icon: FileText },
  { name: "Email Automation", href: "/email-automation", icon: Mail },
  { name: "FAQ", href: "/faq", icon: HelpCircle },
];

export function Navigation() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = React.useState(false);
  const { scrollY } = useScroll();

  const headerBg = useTransform(
    scrollY,
    [0, 50],
    ["rgba(255,255,255,0)", "rgba(255,255,255,0.8)"]
  );
  const headerBlur = useTransform(scrollY, [0, 50], [0, 20]);
  const headerBorder = useTransform(
    scrollY,
    [0, 50],
    ["rgba(0,0,0,0)", "rgba(0,0,0,0.05)"]
  );

  return (
    <motion.header
      style={{
        backgroundColor: headerBg,
        backdropFilter: useTransform(headerBlur, (v) => `blur(${v}px) saturate(180%)`),
        borderBottomColor: headerBorder,
      }}
      className="sticky top-0 z-50 w-full border-b transition-shadow"
    >
      <div className="container flex h-16 items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={spring.snappy}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 shadow-lg shadow-primary-500/25"
          >
            <span className="text-lg font-bold text-white">P</span>
          </motion.div>
          <span className="hidden font-semibold text-xl sm:inline-block tracking-tight">
            PathOptimizer
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex lg:items-center lg:gap-1">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "relative flex items-center gap-2 px-4 py-2 text-sm font-medium transition-colors rounded-full",
                pathname === item.href
                  ? "text-primary-600"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/80"
              )}
            >
              {pathname === item.href && (
                <motion.div
                  layoutId="nav-active"
                  className="absolute inset-0 rounded-full bg-primary-50"
                  transition={spring.default}
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                <item.icon className="h-4 w-4" />
                {item.name}
              </span>
            </Link>
          ))}
        </nav>

        {/* CTA Button - Desktop */}
        <div className="hidden lg:flex lg:items-center lg:gap-2">
          <Button asChild variant="ghost" size="sm">
            <Link href="/sign-in">Sign In</Link>
          </Button>
          <Button asChild size="sm" className="rounded-full">
            <Link href="/sign-up">Get Started</Link>
          </Button>
        </div>

        {/* Mobile Menu */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild className="lg:hidden">
            <Button variant="ghost" size="icon" className="rounded-full">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[300px] sm:w-[400px] bg-white/90 backdrop-blur-xl">
            <div className="flex flex-col gap-6">
              {/* Mobile Logo */}
              <Link href="/" className="flex items-center space-x-2" onClick={() => setIsOpen(false)}>
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-700">
                  <span className="text-lg font-bold text-white">P</span>
                </div>
                <span className="font-semibold text-xl">PathOptimizer</span>
              </Link>

              {/* Mobile Navigation */}
              <nav className="flex flex-col gap-1">
                {navItems.map((item) => (
                  <SheetClose asChild key={item.name}>
                    <Link
                      href={item.href}
                      className={cn(
                        "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all",
                        pathname === item.href
                          ? "bg-primary-50 text-primary-600"
                          : "text-slate-600 hover:bg-slate-50"
                      )}
                      onClick={() => setIsOpen(false)}
                    >
                      <item.icon className="h-5 w-5" />
                      {item.name}
                    </Link>
                  </SheetClose>
                ))}
              </nav>

              {/* Mobile CTA */}
              <div className="flex flex-col gap-2 pt-4 border-t border-slate-100">
                <Button asChild variant="outline" className="w-full rounded-xl">
                  <Link href="/sign-in" onClick={() => setIsOpen(false)}>Sign In</Link>
                </Button>
                <Button asChild className="w-full rounded-xl">
                  <Link href="/sign-up" onClick={() => setIsOpen(false)}>Get Started</Link>
                </Button>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </motion.header>
  );
}
