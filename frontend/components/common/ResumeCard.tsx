"use client";

import Link from "next/link";
import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Loader2, MoreVertical } from "lucide-react";
import { useRouter } from "next-nprogress-bar";
import { deleteResume } from "@/lib/actions/resume.actions";
import { useToast } from "../ui/use-toast";
import { usePathname } from "next/navigation";
import { spring } from "@/lib/motion";

const ResumeCard = ({
  resume,
  refreshResumes,
}: {
  resume: any;
  refreshResumes: () => void;
}) => {
  if (!resume) {
    return (
      <div className="relative aspect-[1/1.2] rounded-2xl bg-slate-100 animate-pulse">
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-slate-200 to-slate-100" />
      </div>
    );
  }

  const router = useRouter();
  const pathname = usePathname();
  const myResume = JSON.parse(resume);
  const [openAlert, setOpenAlert] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const onDelete = async () => {
    setIsLoading(true);
    const result = await deleteResume(myResume.resumeId, pathname);
    setIsLoading(false);
    setOpenAlert(false);

    if (result.success) {
      toast({
        title: "Resume deleted",
        description: "Your resume has been removed.",
      });
      refreshResumes();
    } else {
      toast({
        title: "Something went wrong",
        description: result?.error,
        variant: "destructive",
      });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -6, boxShadow: "0 24px 48px -12px rgba(0,0,0,0.12)" }}
      whileTap={{ scale: 0.98 }}
      transition={spring.default}
      className="relative aspect-[1/1.2] flex flex-col rounded-2xl overflow-hidden bg-white shadow-lg shadow-slate-200/50"
    >
      <Link
        href={"/my-resume/" + myResume.resumeId + "/view"}
        className="flex-grow relative"
      >
        <div
          className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-slate-100"
          style={{
            borderTop: `4px solid ${myResume?.themeColor || "#3b82f6"}`,
          }}
        />
        <div className="relative flex size-full items-center justify-center p-6">
          <motion.img
            src="/img/blank-cv.png"
            width={80}
            height={80}
            alt="Resume preview"
            className="opacity-60"
            whileHover={{ scale: 1.05, opacity: 0.8 }}
            transition={spring.snappy}
          />
        </div>
      </Link>

      <div className="relative px-4 py-3 flex justify-between items-center bg-white/80 backdrop-blur-sm border-t border-slate-100">
        <h2 className="text-sm font-medium text-slate-800 truncate pr-2">
          {myResume.title}
        </h2>

        <DropdownMenu>
          <DropdownMenuTrigger className="p-1.5 rounded-lg hover:bg-slate-100 transition-colors">
            <MoreVertical className="h-4 w-4 text-slate-500" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="rounded-xl">
            <DropdownMenuItem
              onClick={() => router.push("/my-resume/" + myResume.resumeId + "/edit")}
              className="rounded-lg"
            >
              Edit
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => router.push("/my-resume/" + myResume.resumeId + "/view")}
              className="rounded-lg"
            >
              View
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => setOpenAlert(true)}
              className="rounded-lg text-red-600 focus:text-red-600"
            >
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <AlertDialog open={openAlert} onOpenChange={setOpenAlert}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this resume?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. Your resume will be permanently deleted.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isLoading} className="rounded-xl">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={onDelete}
              disabled={isLoading}
              className="rounded-xl bg-red-500 hover:bg-red-600"
            >
              {isLoading ? (
                <>
                  <Loader2 size={16} className="animate-spin mr-2" />
                  Deleting
                </>
              ) : (
                "Delete"
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </motion.div>
  );
};

export default ResumeCard;
