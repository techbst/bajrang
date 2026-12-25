
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  UserRound,
  ChevronDown,
  Package,
  Settings,
  LogOut,
  User
} from "lucide-react";

export function UserMenu({ user, onLogout }: {
  user: { name: string; email: string };
  onLogout: () => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-white py-1.5 pl-1.5 pr-3 transition hover:border-slate-300 hover:bg-slate-50 ml-3"
      >
        <div className="flex size-9 items-center justify-center rounded-lg bg-blue-50 text-primary">
          <UserRound size={19} />
        </div>

        <span className="max-w-32 truncate text-sm font-semibold text-slate-800">
          Hello, {user.name}
        </span>

        <ChevronDown
          size={16}
          className={`text-slate-500 transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div className="absolute right-0 top-full z-50 mt-3 w-64 overflow-hidden rounded-2xl border border-slate-100 bg-white p-2 shadow-xl shadow-slate-900/10">

          <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
            <div className="flex size-10 items-center justify-center rounded-full bg-blue-100 text-blue-700">
              <UserRound size={20} />
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-slate-900 !mb-0">
                {user.name}
              </p>
              <p className="truncate text-xs text-slate-500">
                {user.email}
              </p>
            </div>
          </div>

          <div className="my-2 space-y-1">
            <Link href="/account" onClick={() => setOpen(false)} className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-600 hover:bg-slate-50 hover:text-slate-900">
              <User size={17} /> My Profile
            </Link>

            <Link href="/account?tab=history" onClick={() => setOpen(false)} className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-600 hover:bg-slate-50 hover:text-slate-900">
              <Package size={17} /> My Orders
            </Link>

            <Link href="/account" onClick={() => setOpen(false)} className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-600 hover:bg-slate-50 hover:text-slate-900">
              <Settings size={17} /> Account Settings
            </Link>
          </div>

          <div className="border-t border-slate-100 pt-2">
            <button
              onClick={onLogout}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50"
            >
              <LogOut size={17} /> Logout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
