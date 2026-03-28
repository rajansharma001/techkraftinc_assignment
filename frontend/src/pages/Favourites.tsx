"use client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useProtectedRoute } from "../../context/useProtected";
import { FaHeart } from "react-icons/fa";
import { toast } from "sonner";
import {
  favPropertyApi,
  propertyActionApi,
} from "../../apiCalls/propertyCalls";

type Properties = {
  _id: string;
  title: string;
  address: string;
  price: number;
};

type Fav = {
  userId: string;
  propertyId: Properties;
};
const Favourites = () => {
  useProtectedRoute(false, ["buyer"]);

  const { data, isLoading } = useQuery<Fav[]>({
    queryKey: ["property"],
    queryFn: favPropertyApi,
  });

  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: propertyActionApi,
    onSuccess: () => {
      toast.success("Property removed from favourites.");
      queryClient.invalidateQueries({ queryKey: ["property"] });
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });

  const handleSubmit = (id: string) => {
    mutation.mutate(id);
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-xl font-semibold text-gray-800 mb-6">
          Favourite Properties
        </h2>

        {isLoading ? (
          <p className="text-gray-600 text-sm">Loading properties...</p>
        ) : (
          <div className="flex flex-wrap gap-4">
            {data &&
              data?.map((fav: Fav) => (
                <div
                  key={fav.propertyId?._id}
                  className="w-full flex justify-between items-center sm:w-[48%] lg:w-[31%] bg-white border rounded-lg p-4 shadow-sm hover:-translate-y-1 hover:shadow transition"
                >
                  <div>
                    <h3 className="text-base font-medium text-gray-800 mb-1">
                      {fav.propertyId?.title}
                    </h3>

                    <p className="text-sm text-gray-500 mb-2">
                      {fav.propertyId?.address}
                    </p>

                    <p className="text-sm font-semibold text-gray-900">
                      Rs. {fav.propertyId?.price}
                    </p>
                  </div>
                  <div>
                    <FaHeart
                      onClick={() => handleSubmit(fav.propertyId._id)}
                      size={25}
                      className="text-red-700 cursor-pointer hover:text-black transition-all duration-300 ease-in-out"
                    />
                  </div>
                </div>
              ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Favourites;
