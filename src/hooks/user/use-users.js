"use client";

import { useQuery } from "@tanstack/react-query";

export function useUsers(page, pageSize, search, sortKey, sortDir) {
  return useQuery({
    queryKey: ["users", page, pageSize, search, sortKey, sortDir],
    queryFn: async () => {
      const token = localStorage.getItem("token");

      const res = await fetch(
        `http://localhost:5000/api/users?page=${page}&pageSize=${pageSize}&search=${search}&sortKey=${sortKey}&sortDir=${sortDir}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!res.ok) throw new Error("Failed to fetch users");

      return res.json();
    },
    keepPreviousData: true,
  });
}
