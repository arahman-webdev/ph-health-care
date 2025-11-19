import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"
import Link from "next/link"

interface ProfileOpenProps {
    name?: string,
    role?: string,
    profilePhoto?: string,
    logOut: ()=>void;
}


export function Profile({name, role, profilePhoto, logOut}:ProfileOpenProps) {
    return (
        <Popover>
            <PopoverTrigger asChild>
                <Avatar>
                    <AvatarImage src="https://github.com/shadcn.png" />
                    <AvatarFallback>CN</AvatarFallback>
                </Avatar>
            </PopoverTrigger>
            <PopoverContent className="w-80">
                <div className="">
                    <div className="space-y-2 flex justify-center items-center flex-col">
                        <Avatar>
                            <AvatarImage src={profilePhoto} />
                            <AvatarFallback>CN</AvatarFallback>
                        </Avatar>
                        <p className="text-muted-foreground text-sm">
                          {name}
                        </p>
                        <Link href={'/dashboard'}><Button>View Profile</Button></Link>
                    </div>
                </div>
                <div>
                    <Button className="bg-red-500 flex items-center" onClick={logOut}>Logout</Button>
                </div>
            </PopoverContent>
        </Popover>
    )
}
