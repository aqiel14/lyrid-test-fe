"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { useUpdateUser } from "@/hooks/user/use-update-user";
import { useCreateUser } from "@/hooks/user/use-create-user";
import { toast } from "sonner";

const CreateUserSchema = z.object({
  nama: z.string().min(2, "Nama must be at least 2 chars"),
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Password must be at least 6 chars"),
  role: z.string().min(2, "Role is required"),
});

export function UserForm({ user }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const isEdit = Boolean(user);

  const createUser = useCreateUser();
  const updateUser = useUpdateUser(user?.id);

  const form = useForm({
    resolver: zodResolver(CreateUserSchema),
    defaultValues: {
      nama: user?.nama ?? "",
      email: user?.email ?? "",
      password: "",
      role: user?.role ?? "",
    },
  });

  const onSubmit = (values) => {
    if (isEdit) {
      updateUser.mutate(values, {
        onSuccess: () => {
          toast.success("Berhasil membuat user");
          router.push("/users");
        },
        onError: (err) => alert(err.message),
      });
    } else {
      createUser.mutate(values, {
        onSuccess: () => {
          toast.success("Berhasil update user");
          router.push("/users");
        },
        onError: (err) => alert(err.message),
      });
    }
  };

  return (
    <div className="w-full px-40">
      <h1 className="text-2xl font-semibold mb-6">Create User</h1>

      <form onSubmit={form.handleSubmit(onSubmit)}>
        <FieldGroup className="space-y-4">
          {/* Nama */}
          <Field>
            <FieldLabel>Nama</FieldLabel>
            <Input placeholder="John Doe" {...form.register("nama")} />
            {form.formState.errors.nama && (
              <FieldDescription className="text-red-500">
                {form.formState.errors.nama.message}
              </FieldDescription>
            )}
          </Field>

          {/* Email */}
          <Field>
            <FieldLabel>Email</FieldLabel>
            <Input
              type="email"
              placeholder="johndoe@example.com"
              {...form.register("email")}
            />
            {form.formState.errors.email && (
              <FieldDescription className="text-red-500">
                {form.formState.errors.email.message}
              </FieldDescription>
            )}
          </Field>

          {/* Password */}
          <Field>
            <FieldLabel>Password</FieldLabel>
            <Input
              type="password"
              placeholder="******"
              {...form.register("password")}
            />
            {form.formState.errors.password && (
              <FieldDescription className="text-red-500">
                {form.formState.errors.password.message}
              </FieldDescription>
            )}
          </Field>

          {/* Role */}
          <Field>
            <FieldLabel>Role</FieldLabel>

            <Select
              value={form.watch("role")}
              onValueChange={(value) => form.setValue("role", value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select role" />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="admin">Admin</SelectItem>
                <SelectItem value="staff">Staff</SelectItem>
                <SelectItem value="user">User</SelectItem>
              </SelectContent>
            </Select>

            {form.formState.errors.role && (
              <FieldDescription className="text-red-500">
                {form.formState.errors.role.message}
              </FieldDescription>
            )}
          </Field>

          {/* Submit */}
          <Field>
            <Button type="submit" disabled={loading}>
              {loading ? "Creating..." : "Create User"}
            </Button>
          </Field>
        </FieldGroup>
      </form>
    </div>
  );
}
