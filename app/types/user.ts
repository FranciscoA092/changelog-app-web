import type { Provider } from "./provider";

export interface User {
  name: string;
  email: string;
  avatar: string | null;
  providers: Array<UserProvider> | null;
  subscription: UserSubscription;
}

export type UserPlan = "free" | "premium" | "vip";

export type UserLimiters = {
  changelogs: number;
  projects: number;
};

export type UserSubscription = {
  plan: UserPlan;
  limits: UserLimiters;
  usage: UserLimiters;
};

export type UserProvider = {
  id: string;
  provider: Exclude<Provider, "manual">;
  nickname: string;
  email: string;
  avatar: string;
  scopes: string | Array<string>;
  meta: string | Array<string>;
};
