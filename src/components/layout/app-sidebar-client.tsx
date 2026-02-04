
"use client";

import {
    SidebarMenu,
    SidebarMenuItem,
    SidebarMenuButton,
  } from "@/components/ui/sidebar";
import { LayoutDashboard, Camera, AlertTriangle, Trash2, PieChart, Boxes, Cog } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMounted } from "@/hooks/use-mounted";
  
const menuItems = [
    {
      href: "/",
      label: "Dashboard",
      icon: LayoutDashboard,
    },
    {
      href: "/waste-detection",
      label: "Waste Detection",
      icon: Camera,
    },
    {
      href: "/waste-segregation",
      label: "Waste Segregation",
      icon: Boxes,
    },
    {
      href: "/contamination-alerts",
      label: "Contamination Alerts",
      icon: AlertTriangle,
    },
    {
      href: "/bin-monitoring",
      label: "Bin Monitoring",
      icon: Trash2,
    },
    {
      href: "/segregation-performance",
      label: "Segregation Performance",
      icon: PieChart,
    },
    {
      href: "/settings",
      label: "Settings",
      icon: Cog,
    },
];

export function AppSidebarClient() {
    const mounted = useMounted();
    const pathname = usePathname();

    return (
        <SidebarMenu>
            {menuItems.map((item) => {
              const isActive = mounted && (item.href === "/" ? pathname === "/" : pathname.startsWith(item.href));
              return (
                <SidebarMenuItem key={item.label}>
                    <Link href={item.href}>
                    <SidebarMenuButton
                        isActive={isActive}
                        tooltip={item.label}
                        suppressHydrationWarning
                    >
                        <item.icon className="w-5 h-5" />
                        <span data-sidebar-expanded-only="true">{item.label}</span>
                    </SidebarMenuButton>
                    </Link>
                </SidebarMenuItem>
              )
            })}
        </SidebarMenu>
    );
}
