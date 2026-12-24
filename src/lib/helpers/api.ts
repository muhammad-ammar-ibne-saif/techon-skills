import { CONFIG, HTTP_RESPONSES } from "@/utils/constants";
import { ApiResponse } from "@/utils/interfaces";

/** The message from a failed GraphQL call, for showing to the user. */
export function getGraphQLErrorMessage(error: unknown, fallback: string): string {
  return error instanceof Error && error.message ? error.message : fallback;
}

export function getApiDisplayMessage(
  response: { detail?: string; message?: string },
  fallback: string
): string {
  return response.detail ?? response.message ?? fallback
}

type HandleApiResponseOptions = {
  logoutOnUnauthorized?: boolean
}

export const handleApiResponse = async <T>(
  response: Response | null,
  options?: HandleApiResponseOptions
): Promise<ApiResponse<T>> => {
  if (!response) {
    return { success: false, message: "Unable to reach server" } as ApiResponse<T>;
  }

  const body = (await response.json().catch(() => ({}))) as ApiResponse<T>;

  if (response.status === HTTP_RESPONSES.HTTP_RESPONSE_401.code) {
    if (options?.logoutOnUnauthorized && typeof window !== "undefined") {
      Object.values(CONFIG.STORAGE_KEYS.AUTH).forEach((key) => {
        localStorage.removeItem(key);
      });
    }
    return {
      success: false,
      message: body.message ?? HTTP_RESPONSES.HTTP_RESPONSE_401.message,
      detail: body.detail ?? "Please sign in and try again.",
    } as ApiResponse<T>;
  }

  return body;
}
