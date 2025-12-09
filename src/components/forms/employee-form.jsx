"use client";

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
import { useCreateEmployee } from "@/hooks/employee/use-create-employee";
import { useUpdateEmployee } from "@/hooks/employee/use-update-employee";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

const EmployeeSchema = z.object({
  nama: z.string().min(2, "Nama minimal 2 karakter"),
  nip: z.string().min(3, "NIP minimal 3 karakter"),
  jabatan: z.string().min(2, "Jabatan harus diisi"),
  email: z.string().email("Email tidak valid"),
  telepon: z.string().min(5, "Telepon minimal 5 karakter"),
  foto: z.any().optional(),
});

export default function EmployeeForm({ employee }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState(employee?.foto_url || null);

  const createEmployee = useCreateEmployee();
  const updateEmployee = useUpdateEmployee();
  const isEdit = Boolean(employee);

  const form = useForm({
    resolver: zodResolver(EmployeeSchema),
    defaultValues: {
      nama: employee?.nama || "",
      nip: employee?.nip || "",
      jabatan: employee?.jabatan || "",
      email: employee?.email || "",
      telepon: employee?.telepon || "",
      foto: "",
    },
  });

  const { watch, setValue } = form;
  const fotoFile = watch("foto")?.[0];

  // Preview file or existing photo
  useEffect(() => {
    if (!fotoFile) {
      setPreview(employee?.foto_url || null);
      return;
    }

    if (fotoFile.size > 300 * 1024) {
      alert("File size must be less than 300KB");
      setValue("foto", null);
      setPreview(employee?.foto_url || null);
      return;
    }

    const objectUrl = URL.createObjectURL(fotoFile);
    setPreview(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [fotoFile, employee, setValue]);

  const onSubmit = (values) => {
    console.log("values", values);
    setLoading(true);

    if (isEdit) {
      updateEmployee.mutate(
        { id: employee.id, ...values },
        {
          onSuccess: () => {
            setLoading(false);
            toast.success("Berhasil membuat employee");
            router.push("/employees");
          },
          onError: (err) => {
            setLoading(false);
            toast.success("Berhasil update employee");
            alert(err.message);
          },
        }
      );
    } else {
      createEmployee.mutate(values, {
        onSuccess: () => {
          setLoading(false);
          router.push("/employees");
        },
        onError: (err) => {
          setLoading(false);
          alert(err.message);
        },
      });
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto p-4">
      <h1 className="text-2xl font-semibold mb-6">
        {isEdit ? "Edit Pegawai" : "Tambah Pegawai"}
      </h1>

      <form onSubmit={form.handleSubmit(onSubmit)}>
        <FieldGroup className="space-y-4">
          <Field>
            <FieldLabel>Nama</FieldLabel>
            <Input placeholder="John Doe" {...form.register("nama")} />
            {form.formState.errors.nama && (
              <FieldDescription className="text-red-500">
                {form.formState.errors.nama.message}
              </FieldDescription>
            )}
          </Field>

          <Field>
            <FieldLabel>NIP</FieldLabel>
            <Input placeholder="12345" {...form.register("nip")} />
            {form.formState.errors.nip && (
              <FieldDescription className="text-red-500">
                {form.formState.errors.nip.message}
              </FieldDescription>
            )}
          </Field>

          <Field>
            <FieldLabel>Jabatan</FieldLabel>
            <Input placeholder="Manager" {...form.register("jabatan")} />
            {form.formState.errors.jabatan && (
              <FieldDescription className="text-red-500">
                {form.formState.errors.jabatan.message}
              </FieldDescription>
            )}
          </Field>

          <Field>
            <FieldLabel>Email</FieldLabel>
            <Input
              type="email"
              placeholder="example@mail.com"
              {...form.register("email")}
            />
            {form.formState.errors.email && (
              <FieldDescription className="text-red-500">
                {form.formState.errors.email.message}
              </FieldDescription>
            )}
          </Field>

          <Field>
            <FieldLabel>Telepon</FieldLabel>
            <Input placeholder="08123456789" {...form.register("telepon")} />
            {form.formState.errors.telepon && (
              <FieldDescription className="text-red-500">
                {form.formState.errors.telepon.message}
              </FieldDescription>
            )}
          </Field>

          <Field>
            <FieldLabel>Foto</FieldLabel>
            <Input type="file" {...form.register("foto")} />
            {form.formState.errors.foto && (
              <FieldDescription className="text-red-500">
                {form.formState.errors.foto.message}
              </FieldDescription>
            )}

            {preview && (
              <img
                src={preview}
                alt="Preview"
                className="mt-2 w-32 h-32 object-cover rounded border"
              />
            )}
          </Field>

          <Field>
            <Button type="submit" disabled={loading}>
              {loading
                ? "Menyimpan..."
                : isEdit
                ? "Update Pegawai"
                : "Tambah Pegawai"}
            </Button>
          </Field>
        </FieldGroup>
      </form>
    </div>
  );
}
