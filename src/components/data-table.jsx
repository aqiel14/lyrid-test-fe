"use client";

import { Input } from "./ui/input";
import { Button } from "./ui/button";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "./ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export default function DataTable({
  title,
  columns,
  data,
  total,
  totalPages,
  page,
  pageSize,
  setPageSize,
  sortKey,
  sortDir,
  searchValue,
  onSearch,
  onPageChange,
  onSort,
  onCreate,
}) {
  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">{title}</h2>
        <Button onClick={onCreate}>Create</Button>
      </div>

      {/* Search with instant fetch */}
      <div className="flex justify-between items-center">
        <Input
          placeholder="Search..."
          className="max-w-xs"
          value={searchValue}
          onChange={(e) => onSearch(e.target.value)}
        />

        <Select
          onValueChange={(val) => setPageSize(val)}
          defaultValue={pageSize}
        >
          <SelectTrigger>
            <SelectValue placeholder="Page Size" />
          </SelectTrigger>

          <SelectContent>
            <SelectItem value={1}>1</SelectItem>
            <SelectItem value={5}>5</SelectItem>
            <SelectItem value={10}>10</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Table */}
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              {columns.map((col) => (
                <TableHead
                  key={col.key}
                  onClick={() => onSort(col.key)}
                  className="cursor-pointer select-none"
                >
                  {col.label}
                  {sortKey === col.key ? (sortDir === "asc" ? " ↑" : " ↓") : ""}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>

          <TableBody>
            {data.length === 0 && (
              <TableRow>
                <TableCell colSpan={columns.length} className="text-center">
                  No data available
                </TableCell>
              </TableRow>
            )}

            {data.map((item, i) => (
              <TableRow key={i}>
                {columns.map((col) => (
                  <TableCell
                    key={col.key}
                    className={
                      col.key === "actions" ? "flex justify-end gap-2" : ""
                    }
                  >
                    {col.render ? col.render(item) : item[col.key]}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          disabled={page === 1}
          onClick={() => onPageChange(page - 1)}
        >
          Previous
        </Button>

        <p>
          Page {page} of {totalPages}
        </p>

        <Button
          variant="outline"
          disabled={data.length < pageSize}
          onClick={() => onPageChange(page + 1)}
        >
          Next
        </Button>
      </div>
    </div>
  );
}
