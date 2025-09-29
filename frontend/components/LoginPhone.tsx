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
import { loginPhone } from "@/lib/queries";
import toast from "react-hot-toast";
import Image from "next/image";

const FormSchema = z.object({
  phone: z.string(),
});

export function LoginPhone() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      phone: "",
    },
  });

  async function onSubmit(data: z.infer<typeof FormSchema>) {
    setLoading(true);
    const res = await loginPhone(data.phone);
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
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input placeholder="your phone number" {...field} />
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
          rep={form.watch("phone")}
          type="phone"
        />
      )}
    </>
  );
}
