"use client"

import type * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  Home,
  MessageCircle,
  BookOpen,
  Briefcase,
  Building,
  Heart,
  GraduationCap,
  MessageSquare,
  Globe,
  Search,
  MapPin,
  Youtube,
  Users,
} from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar"

const navigationItems = [
  {
    title: "Página principal",
    url: "/",
    icon: Home,
  },
  {
    title: "Grupos por Whatsapp",
    url: "/grupos-whatsapp",
    icon: MessageCircle,
  },
  {
    title: "Programas Educativos",
    url: "/programas-educativos",
    icon: BookOpen,
  },
  {
    title: "Programas autoempleo",
    url: "/programas-autoempleo",
    icon: Briefcase,
  },
  {
    title: "Servicios de empleo",
    url: "/servicios-empleo",
    icon: Building,
  },
  {
    title: "FUNVAL",
    url: "/funval",
    icon: Heart,
  },
  {
    title: "La Academia para la creación de empresas",
    url: "/academia-empresas",
    icon: GraduationCap,
  },
  {
    title: "Charlas",
    url: "/charlas",
    icon: MessageSquare,
  },
  {
    title: "English Connect Recursos",
    url: "/english-connect",
    icon: Globe,
  },
  {
    title: "Links de empleo en Inglés",
    url: "/empleo-ingles",
    icon: Search,
  },
  {
    title: "Links de buscadores de empleo de Argentina",
    url: "/empleo-argentina",
    icon: MapPin,
  },
  {
    title: "Links de buscadores de empleo de Chile",
    url: "/empleo-chile",
    icon: MapPin,
  },
  {
    title: "Canal de YouTube de B&A",
    url: "/youtube",
    icon: Youtube,
  },
  {
    title: "Sección para líderes",
    url: "/lideres",
    icon: Users,
  },
]

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const pathname = usePathname()

  return (
    <Sidebar {...props}>
      <SidebarHeader>
        <div className="flex items-center gap-2 px-4 py-2">
          <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
            <Heart className="size-4" />
          </div>
          <div className="flex flex-col gap-0.5 leading-none">
            <span className="font-semibold">Centro de Bienestar</span>
            <span className="text-xs">y Autosuficiencia</span>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navegación</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navigationItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={pathname === item.url}>
                    <Link href={item.url}>
                      <item.icon className="size-4" />
                      <span className="text-sm">{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  )
}
