import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useCreateEmployee() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (values) => {
      const token = localStorage.getItem("token");
      const formData = new FormData();

      Object.keys(values).forEach((key) => {
        if (key === "foto" && values.foto?.[0]) {
          formData.append(key, values.foto[0]);
        } else {
          formData.append(key, values[key]);
        }
      });

      const res = await fetch("http://localhost:5000/api/pegawai", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to create employee");

      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["employees"] });
    },
  });
}
