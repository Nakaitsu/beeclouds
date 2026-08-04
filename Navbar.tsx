"use client";

import { signOut, useSession } from "next-auth/react";
import { Package, LogOut, User } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const { data: session } = useSession();

  return (
    <header className="border-b bg-white sticky top-0 z-10 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="bg-primary rounded-lg p-1.5">
            <Package className="h-5 w-5 text-primary-foreground" />
          </div>
          <div>
            <span className="font-bold text-slate-900 text-lg leading-tight">BeeClouds</span>
            <p className="text-xs text-slate-400 leading-tight hidden sm:block">Gestão de Objetos</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {session?.user && (
            <div className="hidden sm:flex items-center gap-2 text-sm text-slate-600">
              <User className="h-4 w-4" />
              <span>{session.user.name || session.user.email}</span>
            </div>
          )}
          <Button
            variant="outline"
            size="sm"
            onClick={() => signOut({ callbackUrl: "/login" })}
            className="gap-1.5"
          >
            <LogOut className="h-4 w-4" />
            <span className="hidden sm:inline">Sair</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
