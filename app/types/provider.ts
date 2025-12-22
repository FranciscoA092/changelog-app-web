export type Provider = "manual" | "github";

export type ProviderRepository = {
  id: string;
  name: string;
  full_name: string | null;
  html_url: string;
  description: string | null;
  private: boolean;
  provider: Provider;
};
