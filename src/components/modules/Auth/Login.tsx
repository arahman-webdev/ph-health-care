"use client";

import { cn } from "@/lib/utils";
import { SubmitHandler, useForm } from "react-hook-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Password from "./PasswordInput";
import { useRouter, useSearchParams } from "next/navigation";

type LoginRequest = {
  email: string;
  password: string;
};

export default function LoginForm({ className, ...props }: React.ComponentProps<"div">) {
  const form = useForm<LoginRequest>({
    mode: "onBlur",
    defaultValues: { email: "", password: "" },
  });

  const router = useRouter()
  const searchParams = useSearchParams()
  const redirect = searchParams.get('redirect') || ''


  const onSubmit: SubmitHandler<LoginRequest> = async (data) => {

    try{
      const res = await fetch('http://localhost:5000/api/v1/auth/login', {
        method: "POST",
        headers: {"content-type": "application/json"},
        body: JSON.stringify(data),
        credentials: "include"
      })
      

      const resData = await res.json()
      console.log(resData?.status)
      
      if(res.ok){
        router.push(redirect)
      }
      
     
    }catch(err){
      console.log(err)
    }
   
  };

  return (
    <div
      className={cn(
        "w-full flex items-center justify-center bg-cover bg-center min-h-screen relative",
        className
      )}
      {...props}
    >
      <Card className="w-full max-w-md mx-auto shadow-2xl">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold">Log in to your account</CardTitle>
        </CardHeader>

        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              {/* Email Field */}
              <FormField
                control={form.control}
                name="email"
                rules={{
                  required: "Email is required",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Invalid email address",
                  },
                }}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Enter your email"
                        type="email"
                        {...field}
                    
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Password Field */}
              <FormField
                control={form.control}
                name="password"
                rules={{
                  required: "Password is required",
                  minLength: { value: 6, message: "Password must be at least 6 characters" },
                }}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <Password {...field}  />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button
                type="submit"
               
                className="w-full bg-[#373DD2] hover:bg-[#2d34b8] text-white font-semibold rounded-full py-2 text-base"
              >
               Login
              </Button>
            </form>
          </Form>

          <div className="flex items-center gap-2 my-4">
            <div className="flex-1 h-px bg-gray-300" />
            <span className="text-gray-500 text-xs font-medium">Or</span>
            <div className="flex-1 h-px bg-gray-300" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
