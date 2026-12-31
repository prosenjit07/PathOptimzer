"use client";

import Image from "next/image";
import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "../ui/button";
import Link from "next/link";
import { useRouter } from "next-nprogress-bar";
import { UserButton, useUser } from "@clerk/nextjs";
import { spring } from "@/lib/motion";

const TopBar = () => {
  const router = useRouter();
  const user = useUser();
  const { scrollY } = useScroll();

  const headerBg = useTransform(
    scrollY,
    [0, 50],
    ["rgba(255,255,255,0.6)", "rgba(255,255,255,0.9)"]
  );
  const headerBlur = useTransform(scrollY, [0, 50], [12, 24]);

  return (
    <motion.div
      style={{
        backgroundColor: headerBg,
        backdropFilter: useTransform(headerBlur, (v) => `blur(${v}px) saturate(180%)`),
      }}
      className="sticky top-0 z-50 flex w-full justify-between items-center py-3 px-5 border-b border-white/20 shadow-sm"
    >
      <Link href="/" className="flex gap-2 items-center group">
        <motion.div
          whileHover={{ scale: 1.05, rotate: 2 }}
          whileTap={{ scale: 0.95 }}
          transition={spring.snappy}
        >
          <Image src="/icons/logo.svg" alt="logo" width={48} height={48} />
        </motion.div>
        <p className="text-2xl font-semibold text-slate-800 tracking-tight">
          PathOptimzer
        </p>
      </Link>

      {user ? (
        <div className="flex gap-3 items-center">
          <Button
            variant="outline"
            className="rounded-full"
            onClick={() => router.push("/dashboard")}
          >
            Dashboard
          </Button>
          <UserButton
            appearance={{
              elements: {
                avatarBox: "h-9 w-9 ring-2 ring-white shadow-lg",
              },
            }}
          />
        </div>
      ) : (
        <Button
          className="rounded-full"
          onClick={() => router.push("/sign-up")}
        >
          Get Started
        </Button>
      )}
    </motion.div>
  );
};

export default TopBar;
