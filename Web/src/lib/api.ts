export type ErrorDetail = {
  field: string;
  message: string;
};
export class ApiError extends Error {
  status: number;
  details?: ErrorDetail[];

  constructor(status: number, message: string, details?: ErrorDetail[]) {
    super(message);
    this.status = status;
    this.details = details;
  }
}
type RequestOptions = {
  method?: string;
  body?: unknown;
};

const API_URL = import.meta.env.VITE_API_URL;

export async function request<T>(
  path: string,
  options: RequestOptions = {},
): Promise<T> {
  const { method = "GET", body } = options;
  const response = await fetch(`${API_URL}${path}`, {
    method,
    headers:
      body !== undefined ? { "Content-Type": "application/json" } : undefined,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
  if (response.status === 204) {
    return undefined as T;
  }
  const data = await response.json();

  if (!response.ok) {
    throw new ApiError(
      response.status,
      data.error || "reques failed",
      data.details,
    );
  }
  return data as T;
}
