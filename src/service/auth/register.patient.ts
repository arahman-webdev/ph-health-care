/* eslint-disable @typescript-eslint/no-explicit-any */
"use server"

import z from "zod"

const registerZodSchema = z.object({
  name: z.string().min(4, "Name must be at least 4 characters long"),
  email: z.string().email({ message: "Invalid email address" }),
  password: z.string().min(6, "Password must be at least 6 characters long"),
  confirmPassword: z.string().min(6, "Confirm Password must be at least 6 characters long"),
})

export const registerPatient = async (currentState: any, formData: FormData) => {
  try {
    // Normalize form data
    const payload = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      password: String(formData.get("password") ?? ""),
      confirmPassword: String(
        formData.get("confirm-password") ?? formData.get("confirmPassword") ?? ""
      ),
    }

    // Validate with Zod
    const parsed = registerZodSchema.parse(payload)

    // Custom check: passwords match
    if (parsed.password !== parsed.confirmPassword) {
      return {
        success: false,
        status: 400,
        message: "Passwords do not match",
        fields: { confirmPassword: "Passwords do not match" },
      }
    }

    // Call your backend API
    const res = await fetch("http://localhost:5000/api/v1/user/create-patient", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: parsed.name,
        email: parsed.email,
        password: parsed.password,
      }),
    })

    const data = await res.json().catch(() => null)

    if (!res.ok) {
      return {
        success: false,
        status: res.status,
        message: data?.message ?? `Server responded with ${res.status}`,
        fields: data?.errors ?? null,
      }
    }

    // ✅ Success
    return {
      success: true,
      status: res.status,
      message: data?.message ?? "Registered successfully",
      data: data?.data ?? null,
    }
  } catch (error: any) {
    // Handle Zod validation errors
    if (error?.issues) {
      const fields: Record<string, string> = {}
      for (const issue of error.issues) {
        const path = issue.path?.[0] ?? "form"
        fields[path] = issue.message
      }
      return {
        success: false,
        status: 422,
        message: "Validation failed",
        fields,
      }
    }

    console.error("registerPatient server action error:", error)
    return {
      success: false,
      status: 500,
      message: error?.message ?? "Internal Server Error",
    }
  }
}
