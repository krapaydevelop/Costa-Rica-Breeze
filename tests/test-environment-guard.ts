export interface TestEnvironmentConfig {
  supabaseUrl?: string;
  environment?: string;
  anonKey?: string;
  serviceRoleKey?: string;
  testUserPassword?: string;
}

export const PRODUCTION_SUPABASE_PROJECT_REF = "uxpkvytqgosbzdemsnvw";

export function assertIsolatedTestEnvironment(config: TestEnvironmentConfig): void {
  const projectRef = config.supabaseUrl?.match(/^https:\/\/([a-z0-9-]+)\.supabase\.co\/?$/i)?.[1];
  if (projectRef === PRODUCTION_SUPABASE_PROJECT_REF) {
    throw new Error("Refusing to run tests: NEXT_PUBLIC_SUPABASE_URL points to the production Supabase project.");
  }
  if (config.environment !== "isolated") {
    throw new Error("Refusing to run tests: set CRB_TEST_ENVIRONMENT=isolated in .env.test after configuring a dedicated Supabase test project or branch.");
  }
  if (!projectRef || !config.anonKey || !config.serviceRoleKey || !config.testUserPassword) {
    throw new Error("Refusing to run tests: isolated Supabase URL, anon key, service role key, and TEST_USER_PASSWORD are required in .env.test.");
  }
}
