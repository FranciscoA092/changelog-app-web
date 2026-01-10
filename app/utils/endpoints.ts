const endpoints = {
  auth: {
    login: "/auth/login",
    logout: "/auth/logout",
    signup: "/auth/signup",
    forgot_password: {
      request: "/auth/forgot-password",
      reset: "/auth/reset-password",
    },
    user: "/user",
    provider: {
      connect: "/provider/:provider/connect",
    },
  },
  user: {
    change_password: "/user/change-password",
    update: "/user",
    delete_account: "/user/delete-account",
  },
  projects: {
    get: "/application",
    show: "/application/:id",
    store: "/application",
    update: "/application/:id",
    delete: "/application/:id",
  },
  changelog: {
    get: "/application/:projectId/changelog-entry",
    show: "/application/:projectId/changelog-entry/:id",
    store: "/application/:projectId/changelog-entry",
    update: "/application/:projectId/changelog-entry/:id",
    delete: "/application/:projectId/changelog-entry/:id",
  },
  providers: {
    repositories: "/provider/:provider/repositories",
  },
  public: {
    changelogs: "/public/changelog-entries/:projectId",
    project: "/public/application/slug/:slug",
    follower: {
      request: "/public/application/follower/:project/request",
      register: "/public/application/follower/:project/register",
    },
  },
  plan: {
    checkout: "/plans/checkout/:plan",
    portal: "/plans/billing-portal",
  },
} as const;

export default endpoints;

type ExtractEndpoints<T> = T extends string
  ? T
  : T extends Record<string, any>
  ? { [K in keyof T]: ExtractEndpoints<T[K]> }[keyof T]
  : never;

type EndpointPath = ExtractEndpoints<typeof endpoints>;
type EndpointParams = Record<string, string | number>;

export function endpoint(
  endpointPath: EndpointPath,
  params?: EndpointParams
): string {
  let url = endpointPath as string;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      url = url.replace(`:${key}`, String(value));
      url = url.replace(`{${key}}`, String(value));
    });

    const unusedParams = Object.entries(params).filter(
      ([key]) =>
        !endpointPath.includes(`:${key}`) && !endpointPath.includes(`{${key}}`)
    );

    if (unusedParams.length > 0) {
      const queryString = unusedParams
        .map(
          ([key, value]) =>
            `${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`
        )
        .join("&");
      url += `?${queryString}`;
    }
  }

  return url;
}
