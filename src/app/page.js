'use client';
import { useEffect, useState } from "react";
import Headers from "./components/Headers";
import User from "./components/User";
import Loading from "./components/Loading";

export default function Home() {
  const url = "https://randomuser.me/api/?results=5";
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const dataFetch = async () => {
      const response = await fetch(url);
      const data = await response.json();

      setUsers(data.results);
      
      setLoading(false);
    };

    dataFetch();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col border border-gray-300 rounded-sm bg-gray-100 h-screen w-full">
        <div className="border-b border-gray-300 py-3 px-2 font-bold">
          User Details
        </div>
        <div className="flex items-center justify-center h-full">
          <Loading />
        </div>
      </div>
    );
  }

  return (
    <div>
      <Headers />
      <div className="p-4 space-y-4">
      {
        users.map((user) => 
          <User 
          name={user.name}
          gender={user.gender}
          />
        )
      }
      </div>
    </div>
  );
}