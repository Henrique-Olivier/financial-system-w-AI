import { Outlet } from "react-router-dom"

import { ResponsiveAppSidebar } from "@/components/app-sidebar"

export function AppLayout() {
  return (
    <div className="flex min-h-dvh bg-[#070808] text-zinc-100">
      <ResponsiveAppSidebar />
      <main
        aria-label="Financial Intelligence Platform"
        className="min-h-dvh min-w-0 flex-1 pt-16 md:pt-0"
      >
        <Outlet />
      </main>
    </div>
  )
}
