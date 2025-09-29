"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import OtpModal from "./OtpModal";
import { useState } from "react";
import { loginEmail } from "@/lib/queries";
import toast from "react-hot-toast";
import Image from "next/image";

const FormSchema = z.object({
  email: z.string().min(2, {
    message: "Email must email must be formatted correctly.",
  }),
});

export function LoginEmail() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      email: "",
    },
  });

  async function onSubmit(data: z.infer<typeof FormSchema>) {
    setLoading(true);
    const res = await loginEmail(data.email);
    if (res.success) {
      setLoading(false);
      setOpen(true);
      toast.success(res.message);
    } else {
      setLoading(false);
      toast.error(res.message);
    }
  }

  return (
    <>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="w-2/3 space-y-6"
        >
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input placeholder="your email address" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button className="w-full cursor-pointer" type="submit">
            {loading ? (
              <Image
                src="/icons/loading.svg"
                alt="loading"
                height={30}
                width={30}
              ></Image>
            ) : (
              "Submit"
            )}
          </Button>
        </form>
      </Form>
      {open && (
        <OtpModal
          isOpen={(item) => setOpen(item)}
          rep={form.watch("email")}
          type="email"
        />
      )}
    </>
  );
}
