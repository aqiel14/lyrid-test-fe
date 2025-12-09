"use client";
import { UserForm } from "@/components/forms/user-form";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function EditUserPage({ params }) {
  const { id } = useParams();
  const [user, setUser] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");

    async function fetchUser() {
      setIsLoading(true);
      const res = await fetch(`http://localhost:5000/api/users/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      setUser(data.user);
      setIsLoading(false);
    }

    fetchUser();
  }, [id]);

  if (isLoading) return <p>Loading...</p>;

  return (
    <div className="p-6 w-full flex items-center justify-center">
      <UserForm user={user} />
    </div>
  );
}
