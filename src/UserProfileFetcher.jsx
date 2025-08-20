import React, { useState, useEffect } from "react";

function UserProfileFetcher() {
  const [userData, setUserData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [refreshTrigger, setRefreshTrigger] = useState(false);

  useEffect(() => {
    async function fetchUser() {
      setIsLoading(true);
      setIsError(false);

      try {
        const response = await fetch("https://randomuser.me/api/");
        if (!response.ok) throw new Error("Network response was not ok");

        const data = await response.json();
        setUserData(data.results[0]);
      } catch (error) {
        console.error(error);
        setIsError(true);
      } finally {
        setIsLoading(false);
      }
    }

    fetchUser();
  }, [refreshTrigger]);

  return (
    <div className="p-6 max-w-md mx-auto bg-white shadow-lg rounded-lg text-center">
      <h2 className="text-2xl font-bold mb-4">Random User Profile</h2>

      {isLoading && <p className="text-blue-600">Loading...</p>}

      {isError && (
        <p className="text-red-500">
          Failed to fetch user data. Please try again.
        </p>
      )}

      {userData && !isLoading && !isError && (
        <div className="flex flex-col items-center gap-3">
          <img
            src={userData.picture.large}
            alt="User Profile"
            className="rounded-full shadow-md"
          />
          <p className="text-lg font-medium">
            {userData.name.title} {userData.name.first} {userData.name.last}
          </p>
          <p className="text-gray-600">{userData.email}</p>
        </div>
      )}

      <button
        onClick={() => setRefreshTrigger((prev) => !prev)}
        className="mt-6 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
      >
        Fetch New User
      </button>
    </div>
  );
}
export default UserProfileFetcher