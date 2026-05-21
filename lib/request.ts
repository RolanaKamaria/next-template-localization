export interface RequestOptions extends Omit<RequestInit, "body" | "headers"> {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
}

export interface RequestResponse<T = unknown> {
  data: T | null;
  error: string | null;
  status?: number;
}

export interface ApiErrorResponse {
  error?: string;
  statusCode?: number;
}

export interface ApiSuccessResponse<T = unknown> {
  data?: T;
}

export async function makeRequest<T = unknown>(
  url: string,
  data: Record<string, unknown> | FormData | null = null,
  options: RequestOptions = {},
  withAuth: boolean = false,
  token: string = "",
  headers: Record<string, string> = {},
): Promise<RequestResponse<T>> {
  const defaultOptions: RequestInit = {
    method: data ? "POST" : "GET",
    headers: {
      ...headers,
    },
    redirect: "follow",
    ...options,
  };

  if (data) {
    if (data instanceof FormData) {
      defaultOptions.body = data;
    } else {
      (defaultOptions.headers as Record<string, string>)["Content-Type"] =
        "application/json";
      defaultOptions.body = JSON.stringify(data);
    }
  }

  if (withAuth) {
    (defaultOptions.headers as Record<string, string>)["Authorization"] =
      `Bearer ${token}`;
  }

  try {
    const response = await fetch(
      process.env.NEXT_PUBLIC_SERVER_URL + url,
      defaultOptions,
    );

    if (!response.ok) {
      const responseData = (await response.json()) as ApiErrorResponse;
      console.log("data not ok:", responseData);
      if (responseData) {
        return {
          data: null,
          error: responseData?.error ?? null,
          status: responseData?.statusCode,
        };
      } else {
        return {
          data: null,
          error: response?.statusText ?? null,
          status: response?.status,
        };
      }
    } else {
      const responseData = (await response.json()) as ApiSuccessResponse<T>;
      console.log("data ok:", responseData);
      return { data: responseData?.data ?? null, error: null };
    }
  } catch (error: unknown) {
    if (error instanceof Error) {
      return {
        data: null,
        error: error.message,
      };
    } else {
      return {
        data: null,
        error: String(error),
      };
    }
  }
}
