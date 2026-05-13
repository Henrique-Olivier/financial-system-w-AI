import { useState } from "react"

import type { LucideIcon } from "lucide-react"
import {
  BarChart3,
  Bolt,
  MessageCircle,
  CreditCard,
  Landmark,
  Menu,
  Settings,
  X,
} from "lucide-react"
import { NavLink } from "react-router-dom"

import { cn } from "@/lib/utils"

type SidebarItem = {
  label: string
  href: string
  icon: LucideIcon
  active?: boolean
}

const mainNavigation: SidebarItem[] = [
  {
    label: "Home",
    href: "/",
    icon: MessageCircle,
  },
  {
    label: "Transacoes",
    href: "/transactions",
    icon: Landmark,
  },
  {
    label: "Contas e Cartoes",
    href: "/accounts",
    icon: CreditCard,
  },
  {
    label: "Investimentos",
    href: "/investments",
    icon: BarChart3,
  },
]

const footerNavigation: SidebarItem[] = [
  {
    label: "Configuracoes",
    href: "/settings",
    icon: Settings,
  },
]

type AppSidebarProps = {
  items?: SidebarItem[]
  footerItems?: SidebarItem[]
  className?: string
  onNavigate?: () => void
}

function Brand() {
  return (
    <div className="flex items-center gap-3">
      <div className="grid size-8 place-items-center rounded-[10px] bg-cyan-400 text-[#081112] shadow-[0_0_24px_rgba(34,211,238,0.28)]">
        <Bolt aria-hidden="true" className="size-4 fill-current" />
      </div>
      <span className="text-[17px] font-semibold tracking-[-0.01em] text-zinc-100">
        Zenith
      </span>
    </div>
  )
}

function SidebarLink({
  item,
  onNavigate,
}: {
  item: SidebarItem
  onNavigate?: () => void
}) {
  const Icon = item.icon

  return (
    <NavLink
      to={item.href}
      end={item.href === "/"}
      onClick={onNavigate}
      className={({ isActive }) =>
        cn(
          "group flex h-11 min-w-0 items-center gap-3 rounded-xl px-4 text-[13px] font-semibold text-zinc-500 transition-all duration-200",
          "hover:bg-white/[0.04] hover:text-zinc-200",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/40",
          (isActive || item.active) &&
            "bg-cyan-500/20 text-cyan-100 shadow-[inset_0_0_0_1px_rgba(34,211,238,0.12),0_8px_24px_rgba(8,145,178,0.12)]",
        )
      }
    >
      <Icon aria-hidden="true" className="size-4 shrink-0 transition-colors duration-200" />
      <span className="truncate">{item.label}</span>
    </NavLink>
  )
}

export function AppSidebar({
  items = mainNavigation,
  footerItems = footerNavigation,
  className,
  onNavigate,
}: AppSidebarProps) {
  return (
    <aside
      className={cn(
        "flex min-h-dvh w-[250px] flex-col border-r border-white/[0.06] bg-[#171818] px-5 py-6 text-zinc-100",
        "shadow-[16px_0_60px_rgba(0,0,0,0.18)]",
        className,
      )}
    >
      <Brand />

      <div className="mb-5 mt-10 flex items-center gap-3 rounded-2xl bg-white/[0.018] px-4 py-3.5 ring-1 ring-white/[0.03]">
        <div className="grid size-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-amber-200 via-orange-300 to-cyan-300 text-sm font-bold text-zinc-950">
          JS
        </div>
        <div className="min-w-0">
          <p className="truncate text-[13px] font-semibold leading-tight text-zinc-200">
            Joao Silva
          </p>
          <p className="mt-0.5 text-[11px] font-semibold leading-tight text-cyan-400">
            Premium
          </p>
        </div>
      </div>

      <nav
        aria-label="Principal"
        className="mt-8 space-y-2"
      >
        {items.map((item) => (
          <SidebarLink key={item.href} item={item} onNavigate={onNavigate} />
        ))}
      </nav>

      <nav
        aria-label="Secundaria"
        className="mt-auto space-y-2 pb-1"
      >
        {footerItems.map((item) => (
          <SidebarLink key={item.href} item={item} onNavigate={onNavigate} />
        ))}
      </nav>
    </aside>
  )
}

export function ResponsiveAppSidebar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <AppSidebar className="hidden shrink-0 md:flex" />

      <header className="fixed left-0 right-0 top-0 z-40 flex h-16 items-center justify-between border-b border-white/[0.06] bg-[#171818]/95 px-4 backdrop-blur md:hidden">
        <Brand />
        <button
          type="button"
          aria-label="Abrir menu"
          aria-expanded={isOpen}
          onClick={() => setIsOpen(true)}
          className="grid size-10 place-items-center rounded-xl text-zinc-300 transition-colors hover:bg-white/[0.06] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/40"
        >
          <Menu aria-hidden="true" className="size-5" />
        </button>
      </header>

      {isOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <button
            type="button"
            aria-label="Fechar menu"
            className="absolute inset-0 h-full w-full bg-black/60 backdrop-blur-[2px]"
            onClick={() => setIsOpen(false)}
          />

          <div className="relative h-full w-[min(82vw,250px)]">
            <AppSidebar
              className="h-full"
              onNavigate={() => setIsOpen(false)}
            />
            <button
              type="button"
              aria-label="Fechar menu"
              onClick={() => setIsOpen(false)}
              className="absolute right-3 top-4 grid size-9 place-items-center rounded-xl text-zinc-400 transition-colors hover:bg-white/[0.06] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/40"
            >
              <X aria-hidden="true" className="size-5" />
            </button>
          </div>
        </div>
      )}
    </>
  )
}
