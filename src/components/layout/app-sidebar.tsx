
"use client";

import {
  Sidebar,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarFooter,
  SidebarContent,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import { Icons } from "@/components/icons";
import { UserCircle } from "lucide-react";
import { AppSidebarClient } from "./app-sidebar-client";


export function AppSidebar() {

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <div
          className="flex items-center gap-2"
          data-sidebar-expanded-only="true"
        >
          <Icons.Logo className="w-6 h-6" />
          <span className="text-lg font-semibold font-headline">EcoSort Vision</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <AppSidebarClient />
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
             <SidebarMenuButton tooltip="Profile">
                <UserCircle className="w-5 h-5" />
                <span data-sidebar-expanded-only="true">Jane Doe</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
