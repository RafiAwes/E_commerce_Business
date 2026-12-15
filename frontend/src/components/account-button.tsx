"use client";

import { LogOut, User } from "lucide-react";
import Link from "next/link";
import { DropdownMenu } from "radix-ui";
import { account, useAccount } from "@/lib/account";
import { toast } from "@/lib/toast";

const look =
  "flex h-12 min-w-12 items-center justify-center gap-2 rounded-md font-medium hover:bg-soft lg:px-3";

export function AccountButton() {
  const user = useAccount();
  if (!user)
    return (
      <Link href="/login" className={look}>
        <User className="size-6" aria-hidden="true" />
        <span className="sr-only lg:not-sr-only">Log in</span>
      </Link>
    );

  return (
    <DropdownMenu.Root modal={false}>
      <DropdownMenu.Trigger aria-label="Your account" className={look}>
        <span className="grid size-7 place-items-center rounded-full bg-brand text-sm font-semibold text-on-brand uppercase">
          {[...(user.name || user.email)][0]}
        </span>
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end"
          sideOffset={6}
          collisionPadding={12}
          className="z-50 w-64 rounded-md border border-line bg-card p-1.5 shadow-lg"
        >
          <DropdownMenu.Label className="border-b border-line px-3 pt-1.5 pb-3">
            {user.name && <span className="block truncate font-semibold">{user.name}</span>}
            <span className="block truncate text-sm text-muted">{user.email}</span>
          </DropdownMenu.Label>
          <DropdownMenu.Item
            onSelect={() => {
              account.logOut();
              toast("You're logged out.");
            }}
            className="mt-1.5 flex min-h-11 cursor-pointer items-center gap-2.5 rounded px-3 font-medium outline-none data-highlighted:bg-soft"
          >
            <LogOut className="size-4.5" aria-hidden="true" />
            Log out
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
