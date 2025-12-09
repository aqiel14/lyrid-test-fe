"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useDeleteEmployee() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id) => {
      const token = localStorage.getItem("token");

      const res = await fetch(`http://localhost:5000/api/pegawai/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to delete employee");
      }

      return true;
    },

    onSuccess: () => {
      queryClient.invalidateQueries(["employees"]);
    },
  });
}
