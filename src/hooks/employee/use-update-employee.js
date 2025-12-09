import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useUpdateEmployee() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, ...values }) => {
      const token = localStorage.getItem("token");
      const formData = new FormData();

      Object.entries(values).forEach(([key, value]) => {
        if (key === "foto" && value?.length > 0) {
          formData.append(key, value[0]); // foto is FileList
        } else if (value !== undefined && value !== null) {
          formData.append(key, value);
        }
      });

      const res = await fetch(`http://localhost:5000/api/pegawai/${id}`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to update employee");

      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["employees"] });
    },
  });
}
