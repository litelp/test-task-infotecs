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
  const response = await fetch(url.toString());
  if (!response.ok) {
    throw new Error(
      `Request failed: ${response.status} ${response.statusText}`
    );
  }
  const data = await response.json();
  return data;
}
