import type { Project } from "./project";
import type { ProviderRepository } from "./provider";
import type { User } from "./user";

export interface LaravelValidationErrors {
  message: string;
  errors: Record<string, string[]>;
}

export type ResponseDefault = {
  message: string;
};

export type PaginationMeta = {
  current_page: number;
  last_page: number;
  from: number;
  per_page: number;
  to: number;
  total: number;
};

export type PaginationLinks = {
  first: string | null;
  last: string | null;
  prev: string | null;
  next: string | null;
};

export type ResponseAuthLogin = {
  data: {
    access_token: string;
    token_type: string;
    user: User;
  };
  message: string;
};

export type ResponseGetProjects = {
  data: Array<Project>;
  link: PaginationLinks;
  meta: PaginationMeta;
};

export type RequestPaginationParams = {
  page: number;
  per_page: number;
};

export type ResponseGetRepositoriesProvider = {
  data: Array<ProviderRepository>;
  message: string;
};

export type ResponseUpdateUser = {
  message: string;
  data: User;
};

export type PayloadStoreChangelogEntrie = {
  title: string;
  description: string;
  release_at: string;
};

export type PayloadUserChangePassword = {
  current_password: string;
  password: string;
  password_confirmation: string;
};

export type PayloadUserUpdate = {
  avatar?: string;
  name: string;
};

export type PayloadResetPassword = {
  token: string;
  email: string;
  password: string;
  password_confirmation: string;
};
