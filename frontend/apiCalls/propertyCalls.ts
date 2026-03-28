export const propertyApi = async () => {
  const res = await fetch(
    `${import.meta.env.VITE_API_URL}/api/properties/all-properties`,
    {
      method: "GET",
      credentials: "include",
    },
  );
  const result = await res.json();
  return result.properties;
};

// property action api
export const propertyActionApi = async (propertyId: string) => {
  const res = await fetch(
    `${import.meta.env.VITE_API_URL}/api/fav/action/${propertyId}`,
    {
      method: "POST",
      credentials: "include",
      body: JSON.stringify(propertyId),
    },
  );

  const result = await res.json();
  if (!res.ok) {
    throw new Error(result.error || "API ERROR!");
  }
  return result;
};

// favourite property api call
export const favPropertyApi = async () => {
  const res = await fetch(
    `${import.meta.env.VITE_API_URL}/api/fav/get-fav-properties`,
    {
      method: "GET",
      credentials: "include",
    },
  );
  const result = await res.json();
  return result.favourites;
};
