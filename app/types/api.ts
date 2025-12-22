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
export type ResponseAuthLogin = {
  data: {
    access_token: string;
    token_type: string;
    user: User;
  };
  message: string;
};

export type ResponseGetProjects = Array<Project>;

export type ResponseGetRepositoriesProvider = {
  data: Array<ProviderRepository>;
  message: string;
};

export type PayloadStoreChangelogEntrie = {
  title: string;
  description: string;
  release_at: string;
};
