import type { Provider } from "./provider";

export interface Project {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  logo: string | null;
  provider: Provider;
  enable_follower: boolean;
  followers?: Array<Follower>;
  created_at?: string;
}

export type Follower = {
  id: string;
  email: string;
};

export type ProjectForm = {
  name: string;
  description: string;
  provider: Provider;
  provider_id?: string;
  provider_repository?: string;
  logo: File | string;
  enable_follower: boolean;
};
