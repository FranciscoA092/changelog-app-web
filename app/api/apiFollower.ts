import type { ResponseDefault } from "~/types/api";

export default function apiFollower() {
  const api = useApi();

  function requestFollower(projectId: string, email: string) {
    return api<ResponseDefault>(
      endpoint(endpoints.public.follower.request, { project: projectId }),
      {
        method: "POST",
        body: { email },
      }
    );
  }

  function registerFollower(projectId: string, email: string, token: string) {
    return api<ResponseDefault>(
      endpoint(endpoints.public.follower.register, { project: projectId }),
      {
        method: "POST",
        body: {
          email,
          token,
        },
      }
    );
  }

  return { registerFollower, requestFollower };
}
