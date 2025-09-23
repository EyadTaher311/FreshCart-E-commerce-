"use client"
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input';
import React from 'react'
import { useForm } from 'react-hook-form'
import { Button } from "@/components/ui/button"
import { registerSchema,registerSchemaType } from '@/schema/register.schema';
import {zodResolver} from "@hookform/resolvers/zod"
import axios from 'axios';
import { toast } from "sonner"
import { useRouter } from 'next/navigation';




export default function Register() {

  return (
  <>

</>
  );
}
