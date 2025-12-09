"use client";

import { useState } from "react";
import { useUsers } from "@/hooks/user/use-users";
import { useRouter } from "next/navigation";
import DataTable from "@/components/data-table";
import { Button } from "@/components/ui/button";
import { Edit, Trash } from "lucide-react";
import { useDeleteUser } from "@/hooks/user/use-delete-user";
import DeleteConfirm from "@/components/delete-confirm";

export default function UsersPage() {
  const deleteUser = useDeleteUser();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState(""); // search is used directly now
  const [sortKey, setSortKey] = useState("name");
  const [sortDir, setSortDir] = useState("asc");
  const [pageSize, setPageSize] = useState(5);

  const router = useRouter();

  const { data, isLoading, error } = useUsers(
    page,
    pageSize,
    search,
    sortKey,
    sortDir
  );

  const columns = [
    { key: "nama", label: "Nama" },
    { key: "email", label: "Email" },
    { key: "role", label: "Role" },
    {
      key: "actions",
      label: "",
      render: (item) => (
        <>
          <Button
            className={""}
            variant="default"
            onClick={() => router.push(`/users/${item.id}`)}
            disabled={item.role === "admin"}
          >
            <Edit />
          </Button>

          <DeleteConfirm
            title="Delete User"
            description={`Are you sure you want to delete ${item.nama}?`}
            onConfirm={() => deleteUser.mutate(item.id)}
            disabled={item.role === "admin"}
          >
            <Button variant={"destructive"}>
              <Trash />
            </Button>
          </DeleteConfirm>
        </>
      ),
    },
  ];

  return (
    <DataTable
      title="Users"
      columns={columns}
      data={data?.data || []}
      total={data?.total || 0}
      page={page}
      totalPages={data?.totalPages}
      pageSize={pageSize}
      setPageSize={setPageSize}
      sortKey={sortKey}
      sortDir={sortDir}
      searchValue={search}
      onSearch={(value) => {
        setSearch(value);
        setPage(1);
      }}
      onPageChange={setPage}
      onSort={(col) => {
        if (sortKey === col) {
          setSortDir(sortDir === "asc" ? "desc" : "asc");
        } else {
          setSortKey(col);
          setSortDir("asc");
        }
        setPage(1);
      }}
      onCreate={() => router.push("/users/create")}
    />
  );
}
