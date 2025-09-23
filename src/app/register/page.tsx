"use client";
import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema, registerSchemaType } from "@/schema/register.schema";
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import axios, { AxiosError } from "axios";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();

  const form = useForm<registerSchemaType>({
    defaultValues: { name: "", email: "", password: "", rePassword: "", phone: "" },
    resolver: zodResolver(registerSchema),
  });

  const handleRegister = async (values: registerSchemaType) => {
    try {
      const res = await axios.post(`${process.env.API}/auth/signup`, values);
      if (res.data.status === "success") {
        toast.success("Registered successfully");
        router.push("/login");
      }
    } catch (err: unknown) {
      if (err instanceof AxiosError)
        toast.error(err.response?.data?.message || "Failed to register");
    }
  };

  const fields: (keyof registerSchemaType)[] = ["name", "email", "password", "rePassword", "phone"];

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gray-50 p-4">
      <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md border border-emerald-100">
        <h1 className="text-3xl font-bold text-center mb-6 text-emerald-600">Register</h1>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleRegister)} className="space-y-4">
            {fields.map((field) => (
              <FormField
                key={field}
                control={form.control}
                name={field} // ✅ properly typed
                render={({ field: f }) => (
                  <FormItem className="space-y-1">
                    <FormLabel className="text-emerald-600 font-medium">
                      {field === "rePassword"
                        ? "Confirm Password"
                        : field.charAt(0).toUpperCase() + field.slice(1)}
                    </FormLabel>
                    <FormControl>
                      <Input
                        {...f}
                        type={
                          field.includes("password")
                            ? "password"
                            : field === "email"
                            ? "email"
                            : "text"
                        }
                        placeholder={
                          field === "rePassword"
                            ? "Confirm your password"
                            : `Enter your ${field}`
                        }
                        className="w-full px-3 py-2 border border-emerald-300 rounded focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                    </FormControl>
                    <FormMessage className="text-xs text-red-500" />
                  </FormItem>
                )}
              />
            ))}
            <Button
              type="submit"
              className="w-full mt-4 bg-emerald-600 hover:bg-emerald-700 text-white"
            >
              Register
            </Button>
          </form>

          <p className="text-sm text-center mt-4">
            Already have an account?{" "}
            <a href="/login" className="text-emerald-600 hover:underline">
              Login
            </a>
          </p>
        </Form>
      </div>
    </div>
  );
}
