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

export async function getUsers(): Promise<UsersResponse> {
  const response = await fetch(`${baseURL}/users`);
  if (!response.ok) {
    throw new Error(
      `Request failed: ${response.status} ${response.statusText}`
    );
  }
  const data = await response.json();
  return data;
}
