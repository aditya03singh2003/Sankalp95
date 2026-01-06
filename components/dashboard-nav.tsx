"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Icons } from "@/components/icons"

interface DashboardNavProps {
  items: {
    title: string
    href: string
    icon: keyof typeof Icons
  }[]
}

export function DashboardNav({ items }: DashboardNavProps) {
  const pathname = usePathname()

  if (!items?.length) {
    return null
  }

  return (
    <nav className="grid items-start gap-2">
      {items.map((item) => {
        const Icon = Icons[item.icon]
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "group flex items-center rounded-md px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground",
              pathname === item.href ? "bg-accent text-accent-foreground" : "transparent",
              item.title === "Dashboard" ? "text-yellow-500 hover:text-yellow-600" : "",
            )}
          >
            {Icon && (
              <Icon
                className={cn(
                  "mr-2 h-4 w-4",
                  pathname === item.href ? "text-accent-foreground" : "text-muted-foreground",
                  item.title === "Dashboard" ? "text-yellow-500" : "",
                )}
              />
            )}
            <span>{item.title}</span>
          </Link>
        )
      })}
    </nav>
  )
}
