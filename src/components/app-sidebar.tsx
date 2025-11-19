"use client"

import * as React from "react"
import {
  IconChartBar,
  IconDashboard,
  IconFolder,
  IconHelp,
  IconInnerShadowTop,
  IconSettings,
  IconStethoscope,
  IconCalendar,
  IconUser,
  IconPill,
  IconCreditCard,
  IconReportAnalytics,
  IconMessageCircle,
} from "@tabler/icons-react"

import { NavMain } from "@/components/nav-main"
import { NavSecondary } from "@/components/nav-secondary"
import { NavUser } from "@/components/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"


import { useEffect, useState } from "react"
import { getMe } from "@/utility/auth"
import { IUser } from "@/types/commonTypes"


const navData = {
  ADMIN: {
    user: {
      name: "Admin",
      email: "admin@hospital.com",
      profilePhoto: "/avatars/admin.jpg",
    },
    navMain: [
      { title: "Dashboard", url: "/admin/dashboard", icon: IconDashboard },
      { title: "Doctors", url: "/admin/doctors", icon: IconStethoscope },
      { title: "Patients", url: "/admin/patients", icon: IconUser },
      { title: "Appointments", url: "/admin/appointments", icon: IconCalendar },
      { title: "Departments", url: "/admin/departments", icon: IconFolder },
      { title: "Reports", url: "/admin/reports", icon: IconReportAnalytics },
    ],
    navSecondary: [
      { title: "Settings", url: "/admin/settings", icon: IconSettings },
      { title: "Help", url: "/help", icon: IconHelp },
    ],
  },

  DOCTOR: {
    user: {
      name: "Dr. Saifa Akter",
      email: "doctor@example.com",
      profilePhoto: "/avatars/doctor.jpg",
    },
    navMain: [
      { title: "Dashboard", url: "/doctor/dashboard", icon: IconDashboard },
      { title: "My Appointments", url: "/doctor/appointments", icon: IconCalendar },
      { title: "Patients", url: "/doctor/patients", icon: IconUser },
      { title: "Prescriptions", url: "/doctor/prescriptions", icon: IconPill },
      { title: "Messages", url: "/doctor/messages", icon: IconMessageCircle },
      { title: "Analytics", url: "/doctor/analytics", icon: IconChartBar },
    ],
    navSecondary: [
      { title: "Profile Settings", url: "/doctor/settings", icon: IconSettings },
      { title: "Get Help", url: "/help", icon: IconHelp },
    ],
  },

  PATIENT: {
    user: {
      name: "Abdur Rahman",
      email: "patient@example.com",
      profilePhoto: "/avatars/patient.jpg",
    },
    navMain: [
      { title: "Dashboard", url: "/patient/dashboard", icon: IconDashboard },
      { title: "Book Appointment", url: "/patient/book", icon: IconCalendar },
      { title: "My Doctors", url: "/patient/doctors", icon: IconStethoscope },
      { title: "Prescriptions", url: "/patient/prescriptions", icon: IconPill },
      { title: "Payments", url: "/patient/payments", icon: IconCreditCard },
      { title: "Messages", url: "/patient/messages", icon: IconMessageCircle },
    ],
    navSecondary: [
      { title: "Settings", url: "/patient/settings", icon: IconSettings },
      { title: "Help", url: "/help", icon: IconHelp },
    ],
  },
}



export function AppSidebar(props: React.ComponentProps<typeof Sidebar>) {
  const [user, setUser] = useState<IUser | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await getMe()
       
          setUser(res.data || null)
        
      } catch (err) {
        console.error("Failed to fetch user:", err)
      } finally {
        setLoading(false)
      }
    }
    fetchUser()
  }, [])

 
  console.log("from dahsboasrd",user)


  if (loading) {
    return (
      <div className="flex h-full items-center justify-center text-muted-foreground">
        Loading sidebar...
      </div>
    )
  }

  // Default to patient if no role found (safety)
  const role = user?.role || "PATIENT"
  console.log(role)
  const data = navData[role]

  console.log("from data ..........................",data)


  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              className="data-[slot=sidebar-menu-button]:!p-1.5"
            >
              <a href="#">
                <IconInnerShadowTop className="!size-5" />
                <span className="text-base font-semibold">HospitalCare</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <NavMain items={data.navMain} />
        <NavSecondary items={data.navSecondary} className="mt-auto" />
      </SidebarContent>

      <SidebarFooter>
        <NavUser
          user={{
            name: user?.name || data.user.name,
            email: user?.email || data.user.email,
            profilePhoto: user?.profilePhoto || data.user.profilePhoto,
          }}
        />
      </SidebarFooter>
    </Sidebar>
  )
}
