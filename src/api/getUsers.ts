import { baseURL } from '../constants';

export type User = {
  id: number;
  firstName: string;
  lastName: string;
  maidenName: string;
  age: number;
  gender: 'male' | 'female';
  phone: string;
  email: string;
  address: Address;
  image: string;
  height: number;
  weight: number;
};

type Address = {
  city: string;
  country: string;
};

type UsersResponse = {
  users: User[];
  total: number;
  skip: number;
  limit: number;
};

export type SortField =
  | 'firstName'
  | 'lastName'
  | 'maidenName'
  | 'age'
  | 'gender'
  | 'phone';
export type SortOrder = 'asc' | 'desc';

function httpErrorMessage(status: number): string {
  if (status === 429) return `Too many requests (${status}). Please try later.`;
  if (status >= 400 && status <= 499) return `Client error (${status})`;
  if (status >= 500 && status <= 599) return `Server error (${status})`;
  return `HTTP error (${status})`;
}

export async function getUsers(
  limit: number,
  skip: number,
  sortBy?: SortField,
  order?: SortOrder
): Promise<UsersResponse> {
  const url = new URL(`${baseURL}/users`);
  url.searchParams.set('limit', String(limit));
  url.searchParams.set('skip', String(skip));
  if (sortBy && order) {
    url.searchParams.set('sortBy', sortBy);
    url.searchParams.set('order', order);
  }

  let response: Response;

  try {
    response = await fetch(url.toString());
  } catch {
    throw new Error('Network error');
  }

  if (!response.ok) {
    throw new Error(httpErrorMessage(response.status));
  }
  const data = await response.json();
  return data;
}
