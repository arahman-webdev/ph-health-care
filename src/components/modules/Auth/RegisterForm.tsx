/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { registerPatient } from "@/service/auth/register.patient"
import { useActionState, useState } from "react"

const RegisterForm = () => {
  const [serverState, formAction, isPending] = useActionState(registerPatient, null)
  const [localErrors, setLocalErrors] = useState<Record<string, string> | null>(null)

  // Safely sync latest server errors without triggering cascading renders
  if (serverState && serverState.fields && localErrors !== serverState.fields) {
    setLocalErrors(serverState.fields)
  }

  const getFieldError = (field: string): string | null =>
    localErrors?.[field] ?? null

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-center">Register</CardTitle>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="space-y-3">
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="name">Name</FieldLabel>
              <Input
                id="name"
                name="name"
                type="text"
                placeholder="Your name..."
                required
              />
              {getFieldError("name") && (
                <p className="text-sm text-red-500">{getFieldError("name")}</p>
              )}
            </Field>

            <Field>
              <FieldLabel htmlFor="email">Email</FieldLabel>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="m@example.com"
                required
              />
              {getFieldError("email") && (
                <p className="text-sm text-red-500">{getFieldError("email")}</p>
              )}
            </Field>

            <Field>
              <FieldLabel htmlFor="password">Password</FieldLabel>
              <Input id="password" name="password" type="password" required />
              {getFieldError("password") && (
                <p className="text-sm text-red-500">{getFieldError("password")}</p>
              )}
            </Field>

            <Field>
              <FieldLabel htmlFor="confirm-password">Confirm password</FieldLabel>
              <Input
                id="confirm-password"
                name="confirm-password"
                type="password"
                required
              />
              {getFieldError("confirmPassword") && (
                <p className="text-sm text-red-500">{getFieldError("confirmPassword")}</p>
              )}
            </Field>

            <Field>
              <Button type="submit" disabled={isPending}>
                {isPending ? "Registering..." : "Register"}
              </Button>
              <FieldDescription className="text-center">
                Already have an account? <a href="#">Login</a>
              </FieldDescription>
            </Field>
          </FieldGroup>
        </form>

        {/* ✅ Show global success/error message */}
        {serverState?.message && (
          <p
            className={`text-center mt-3 text-sm ${
              serverState.success ? "text-green-600" : "text-red-600"
            }`}
          >
            {serverState.message}
          </p>
        )}
      </CardContent>
    </Card>
  )
}

export default RegisterForm
