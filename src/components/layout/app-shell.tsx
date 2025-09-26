'use client';

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarTrigger,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarGroup,
  SidebarGroupLabel,
} from '@/components/ui/sidebar';
import {
  CirclePlus,
  Home,
  Bot,
  ListChecks,
  Stethoscope,
  HeartPulse,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { guides } from '@/lib/guides-data';

const injuryGuides = guides.filter((g) => g.category === 'injury');
const illnessGuides = guides.filter((g) => g.category === 'illness');

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2">
            <CirclePlus className="h-8 w-8 text-primary" />
            <span className="text-lg font-semibold">Wilderness Aid</span>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={pathname === '/'}>
                <Link href="/">
                  <Home />
                  Home
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>

            <SidebarGroup>
              <SidebarGroupLabel className="flex items-center gap-2">
                <Stethoscope />
                Injury Guides
              </SidebarGroupLabel>
              {injuryGuides.map((guide) => (
                <SidebarMenuItem key={guide.id}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname === `/guides/${guide.id}`}
                    tooltip={guide.title}
                  >
                    <Link href={`/guides/${guide.id}`}>
                      <guide.Icon />
                      <span>{guide.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarGroup>

            <SidebarGroup>
              <SidebarGroupLabel className="flex items-center gap-2">
                <HeartPulse />
                Illness Guides
              </SidebarGroupLabel>
              {illnessGuides.map((guide) => (
                <SidebarMenuItem key={guide.id}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname === `/guides/${guide.id}`}
                    tooltip={guide.title}
                  >
                    <Link href={`/guides/${guide.id}`}>
                      <guide.Icon />
                      <span>{guide.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarGroup>

            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={pathname === '/improvise'}>
                <Link href="/improvise">
                  <Bot />
                  Improvisation Tool
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={pathname === '/checklist'}>
                <Link href="/checklist">
                  <ListChecks />
                  Emergency Checklist
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="flex items-center gap-2 border-b p-4 md:hidden">
          <SidebarTrigger />
          <div className="flex items-center gap-2">
            <CirclePlus className="h-7 w-7 text-primary" />
            <span className="text-md font-semibold">Wilderness Aid</span>
          </div>
        </header>
        {children}
      </SidebarInset>
    </SidebarProvider>
  );
}
