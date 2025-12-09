"use client";
import EmployeeForm from "@/components/forms/employee-form";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function EditEmployeePage({ params }) {
  const { id } = useParams();
  const [employee, setEmployee] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");

    async function fetchEmployee() {
      setIsLoading(true);
      const res = await fetch(`http://localhost:5000/api/pegawai/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      setEmployee(data.pegawai);
      setIsLoading(false);
    }

    fetchEmployee();
  }, [id]);

  if (isLoading) return <p>Loading...</p>;

  return (
    <div className="p-6 w-full flex items-center justify-center">
      <EmployeeForm employee={employee} />
    </div>
  );
}
