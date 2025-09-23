"use client";

import React, { useState, useEffect, useCallback } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, loginSchemaForm } from "@/schema/login.schema";
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { signIn, useSession } from "next-auth/react";
import axios, { AxiosError } from "axios";
import { toast } from "sonner";

interface Address {
  id: string;
  name: string;
  phone: string;
  city: string;
  street: string;
  postalCode: string;
  [key: string]: string; // allow extra fields from API if any
}

export default function LoginPage() {
  const { data: session, status } = useSession();
  const [loading, setLoading] = useState(false);
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [editingAddress, setEditingAddress] = useState<Address | null>(null);

  // Reset password flow
  const [modalStep, setModalStep] = useState<"email" | "verify" | "reset" | null>(null);
  const [email, setEmail] = useState("");
  const [resetCode, setResetCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Address form data
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    city: "",
    street: "",
    postalCode: "",
  });

  // Login form
  const form = useForm<loginSchemaForm>({
    defaultValues: { email: "", password: "" },
    resolver: zodResolver(loginSchema),
  });

  // ---------------- LOGIN ----------------
  const handleLogin = async (values: loginSchemaForm) => {
    setLoading(true);
    try {
      const res = await signIn("credentials", {
        redirect: false,
        email: values.email,
        password: values.password,
      });

      if (res?.ok) toast.success("Logged in successfully");
      else toast.error(res?.error || "Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  // ---------------- FETCH ADDRESSES ----------------
  const fetchAddresses = useCallback(async () => {
    if (!session?.token) return;
    setLoading(true);
    try {
      const res = await axios.get("https://ecommerce.routemisr.com/api/v1/addresses", {
        headers: { token: session.token },
      });
      setAddresses(res.data.data || []);
    } catch (err: unknown) {
      if (err instanceof AxiosError)
      toast.error(err.response?.data?.message || "Failed to fetch addresses");
    } finally {
      setLoading(false);
    }
  }, [session?.token]);

  useEffect(() => {
    fetchAddresses();
  }, [fetchAddresses]);

  // ---------------- ADD / EDIT ADDRESS ----------------
  const saveAddress = async () => {
    if (!formData.name || !formData.phone || !formData.city) return toast.error("Fill required fields");
    if (!session?.token) return;

    setLoading(true);
    try {
      if (editingAddress) {
        await axios.put(`https://ecommerce.routemisr.com/api/v1/addresses/${editingAddress.id}`, formData, {
          headers: { token: session.token },
        });
        toast.success("Address updated");
      } else {
        await axios.post("https://ecommerce.routemisr.com/api/v1/addresses", formData, {
          headers: { token: session.token },
        });
        toast.success("Address added");
      }
      setFormData({ name: "", phone: "", city: "", street: "", postalCode: "" });
      setEditingAddress(null);
      fetchAddresses();
    } catch (err: unknown) {
      if (err instanceof AxiosError)
        toast.error(err?.response?.data?.message || "Failed to save address");
    } finally {
      setLoading(false);
    }
  };

  const editAddress = (addr: Address) => {
    setEditingAddress(addr);
    setFormData({ ...addr });
  };

  const deleteAddress = async (id: string) => {
    if (!session?.token) return;
    setLoading(true);
    try {
      await axios.delete(`https://ecommerce.routemisr.com/api/v1/addresses/${id}`, {
        headers: { token: session.token },
      });
      toast.success("Address deleted");
      fetchAddresses();
    } catch (err: unknown) {
      if (err instanceof AxiosError)
        toast.error(err?.response?.data?.message || "Failed to delete address");
    } finally {
      setLoading(false);
    }
  };

  // ---------------- RESET PASSWORD ----------------
  const sendResetEmail = async () => {
    if (!email) return toast.error("Enter your email");
    setLoading(true);
    try {
      const res = await axios.post(`${process.env.API}/auth/forgotPasswords`, { email });
      toast.success(res.data.message || "Check your email for reset code");
      setModalStep("verify");
    } catch (err: unknown) {
      if(err instanceof AxiosError)
      toast.error(err.response?.data?.message || "Failed to send reset code");
    } finally {
      setLoading(false);
    }
  };

  const verifyResetCode = async () => {
    if (!resetCode) return toast.error("Enter reset code");
    setLoading(true);
    try {
      await axios.post(`${process.env.API}/auth/verifyResetCode`, { email, resetCode });
      toast.success("Code verified successfully");
      setModalStep("reset");
    } catch (err: unknown) {
      if(err instanceof AxiosError)
      toast.error(err.response?.data?.message || "Invalid code");
    } finally {
      setLoading(false);
    }
  };

  const resetPassword = async () => {
    if (!newPassword || newPassword !== confirmPassword) return toast.error("Passwords do not match");
    setLoading(true);
    try {
      await axios.patch(`${process.env.API}/auth/resetPasswords`, { email, resetCode, password: newPassword, confirmPassword });
      toast.success("Password reset successfully");
      setModalStep(null);
      setEmail(""); setResetCode(""); setNewPassword(""); setConfirmPassword("");
    } catch (err: unknown) {
      if(err instanceof AxiosError)
      toast.error(err.response?.data?.message || "Failed to reset password");
    } finally {
      setLoading(false);
    }
  };

  // ---------------- MODAL ----------------
  const renderModal = () => {
    if (!modalStep) return null;
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-6 w-96 relative">
          <button className="absolute top-2 right-2 text-gray-500 hover:text-gray-700" onClick={() => setModalStep(null)} disabled={loading}>✕</button>
          {modalStep === "email" && (
            <>
              <h2 className="text-xl font-bold mb-4 text-emerald-600">Forgot Password</h2>
              <Input placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} className="mb-4 border-emerald-300 focus:ring-emerald-500 focus:border-emerald-500"/>
              <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white" onClick={sendResetEmail} disabled={loading}>
                {loading ? "Sending..." : "Send Reset Code"}
              </Button>
            </>
          )}
          {modalStep === "verify" && (
            <>
              <h2 className="text-xl font-bold mb-4 text-emerald-600">Verify Reset Code</h2>
              <Input placeholder="Enter reset code" value={resetCode} onChange={(e) => setResetCode(e.target.value)} className="mb-4 border-emerald-300 focus:ring-emerald-500 focus:border-emerald-500"/>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setModalStep("email")} disabled={loading}>Back</Button>
                <Button className="bg-emerald-600 hover:bg-emerald-700 text-white" onClick={verifyResetCode} disabled={loading}>
                  {loading ? "Verifying..." : "Verify"}
                </Button>
              </div>
            </>
          )}
          {modalStep === "reset" && (
            <>
              <h2 className="text-xl font-bold mb-4 text-emerald-600">Reset Password</h2>
              <Input placeholder="New Password" type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className="mb-4 border-emerald-300 focus:ring-emerald-500 focus:border-emerald-500"/>
              <Input placeholder="Confirm Password" type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className="mb-4 border-emerald-300 focus:ring-emerald-500 focus:border-emerald-500"/>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setModalStep("verify")} disabled={loading}>Back</Button>
                <Button className="bg-emerald-600 hover:bg-emerald-700 text-white" onClick={resetPassword} disabled={loading}>
                  {loading ? "Resetting..." : "Reset Password"}
                </Button>
              </div>
            </>
          )}
        </div>
      </div>
    );
  };

  if (status === "loading") return <p className="text-center mt-10 text-emerald-600">Loading...</p>;

  // ---------------- LOGIN FORM ----------------
  if (!session?.user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
        <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg border border-emerald-100">
          <h1 className="text-3xl font-bold text-center mb-6 text-emerald-600">Login</h1>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(handleLogin)} className="space-y-4">
              <FormField control={form.control} name="email" render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-emerald-600">Email</FormLabel>
                  <FormControl><Input type="email" placeholder="you@example.com" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )}/>
              <FormField control={form.control} name="password" render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-emerald-600">Password</FormLabel>
                  <FormControl><Input type="password" placeholder="Your password" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )}/>
              <Button type="submit" className="w-full mt-4 bg-emerald-600 hover:bg-emerald-700 text-white" disabled={loading}>
                {loading ? "Logging in..." : "Login"}
              </Button>
            </form>
          </Form>
          <div className="mt-4 text-center">
            <button className="text-emerald-600 hover:underline" onClick={() => setModalStep("email")}>Forgot Password?</button>
          </div>
          {renderModal()}
        </div>
      </div>
    );
  }

  // ---------------- LOGGED-IN USER DASHBOARD ----------------
  return (
    <div className="min-h-screen p-6 bg-gray-50">
      <h1 className="text-3xl font-bold text-emerald-600 mb-6 text-center">Your Addresses</h1>

      <div className="max-w-3xl mx-auto bg-white p-6 rounded-xl shadow-md space-y-6">
        {/* Address Form */}
        <div className="space-y-4">
          <Input placeholder="Name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
          <Input placeholder="Phone" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
          <Input placeholder="City" value={formData.city} onChange={(e) => setFormData({ ...formData, city: e.target.value })} />
          <Input placeholder="Street" value={formData.street} onChange={(e) => setFormData({ ...formData, street: e.target.value })} />
          <Input placeholder="Postal Code" value={formData.postalCode} onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })} />
          <Button className="bg-emerald-600 hover:bg-emerald-700 text-white w-full" onClick={saveAddress} disabled={loading}>
            {editingAddress ? "Update Address" : "Add Address"}
          </Button>
        </div>

        {/* Address List */}
        <div className="space-y-4">
          {addresses.map(addr => (
            <div key={addr.id} className="p-4 border rounded flex justify-between items-center">
              <div>
                <p className="font-semibold">{addr.name} - {addr.phone}</p>
                <p>{addr.city}, {addr.street}, {addr.postalCode}</p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => editAddress(addr)}>Edit</Button>
                <Button className="bg-red-500 hover:bg-red-600 text-white" onClick={() => deleteAddress(addr.id)}>Delete</Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
