'use client';

import Link from 'next/link';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/shadcn/dialog';
import { Button } from '@/components/shadcn/button';

/** Shown when a guest tries to save, bookmark or track something */
export function LoginPrompt({ reason, onClose }: { reason: string | null; onClose: () => void }) {
  return (
    <Dialog open={reason !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[400px]">
        <DialogHeader>
          <DialogTitle>Log in to continue</DialogTitle>
          <DialogDescription>{reason}</DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-2 sm:flex-row-reverse">
          <Button asChild>
            <Link href="/login">Log in</Link>
          </Button>
          <Button variant="outline" onClick={onClose}>
            Keep browsing
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
