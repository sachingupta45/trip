// src/services/apiHitter.ts
import { useQuery } from "@tanstack/react-query";
// import { api } from "./apiClient";
// import { QUERY_KEYS } from "../constants/queryKeys";
// import type { BooksQueryParams, PaginatedApiResponse, Book } from "../types";

//
// 1) Google user info hook
//
export const useUserInfo = (token) => {
  return useQuery({
    // cache key (includes token so it’s unique per user/token)
    queryKey: ["googleUser", token],

    // function that actually fetches the user data
    queryFn: async () => {
      const res = await fetch(
        `https://www.googleapis.com/oauth2/v1/userinfo?access_token=${token}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        }
      );

      if (!res.ok) {
        throw new Error("Failed to fetch Google user info");
      }

      return res.json();
    },

    // only run when token is present
    enabled: !!token,

    // retry: 2,
    staleTime: 1000 * 60 * 5, // 5 minutes
    refetchOnWindowFocus: false,
  });
};
