"use client"


import Link from 'next/link'
import { Button } from "@/components/ui/button"
import {
    Sheet,
    SheetClose,
    SheetContent,
    SheetFooter,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet"
import { Menu } from 'lucide-react'
import { getMe, logOut } from '@/utility/auth'
import { useEffect, useState } from 'react'

import { Profile } from '../modules/User/Profile'
import { useRouter } from 'next/navigation'
import { IUser } from '@/types/commonTypes'





export default function PublicNavbar() {

    const [user, setUser] = useState<IUser | null>(null)

    useEffect(() => {
        const fetchUser = async () => {
            const response = await getMe()
            setUser(response?.data || null)
        }
        fetchUser()
    }, [])



    const router = useRouter()

    const handleLogout = async () => {
        const result = await logOut()
        if (result.success) {
            setUser(null)
            console.log("Logged out successfully")
            
        }
    }

    const navItems = [
        { href: '#', label: "Consultation" },
        { href: "#", label: "Health Plans" },
        { href: "#", label: "Medicine" },
        { href: "#", label: "Diagnostics" },
        { href: "#", label: "NGOs" },

    ]

    return (
        <div className='sticky top-0 z-50 border-b border-b-gray-100 backdrop:blur dark:bg-background/95'>
            {/* For desktop navbar ---------- */}
            <div className="container mx-auto flex justify-between items-center h-16 px-4">
                <Link href="/" className="flex items-center space-x-2">
                    <span className="text-xl font-bold text-primary">PH Doc</span>
                </Link>
                <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
                    {navItems.map((link) => (
                        <Link
                            key={link.label}
                            href={link.href}
                            className="text-foreground hover:text-primary transition-colors"
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>
                <div className="hidden md:flex items-center space-x-2">
                    {
                        user ? (<>
                            <div><Profile name={user?.name} profilePhoto={user?.profilePhoto} logOut={handleLogout} /></div> </>
                        ) : <Link href="/login" className="text-lg font-medium bg-primary">
                            <Button>Login</Button></Link>
                    }
                </div>

                {/* navbar for mobile devices */}
                <div className='block md:hidden'>
                    <Sheet>
                        <SheetTrigger asChild>
                            <Button variant="outline"><Menu /></Button>
                        </SheetTrigger>
                        <SheetContent>
                            <SheetHeader>
                                <SheetTitle className='sr-only'>Edit profile</SheetTitle>
                            </SheetHeader>
                            <div className="grid flex-1 auto-rows-min gap-6 ">
                                <nav className="flex flex-col   text-sm font-medium">
                                    {navItems.map((link) => (
                                        <Link
                                            key={link.label}
                                            href={link.href}
                                            className="text-foreground hover:text-primary hover:bg-gray-200 p-4 transition-colors"
                                        >
                                            {link.label}
                                        </Link>
                                    ))}
                                </nav>
                            </div>
                            <SheetFooter>
                                <Link href="/login" className="text-lg font-medium bg-primary text-center">
                                    <Button>Login</Button>
                                </Link>
                                <SheetClose asChild>
                                    <Button variant="outline" className='border-none'>Close</Button>
                                </SheetClose>
                            </SheetFooter>
                        </SheetContent>
                    </Sheet>
                </div>
            </div >
        </div >
    )
}
