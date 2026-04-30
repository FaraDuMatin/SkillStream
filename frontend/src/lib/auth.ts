import type { SignInResource, SignUpResource } from "@clerk/types";

interface ClerkError {
  errors?: { message: string }[];
}

/**
 * Handle email/password sign in with Clerk
 */
export async function handleEmailSignIn(
  signIn: SignInResource | undefined | null,
  setActive: ((params: { session: string | null }) => Promise<void>) | undefined,
  email: string,
  password: string
) {
  if (!signIn) {
    throw new Error("Sign in not loaded");
  }

  const result = await signIn.create({
    identifier: email,
    password,
  });

  if (result.status === "complete" && setActive) {
    await setActive({ session: result.createdSessionId });
  }

  return result;
}

/**
 * Handle Google OAuth sign in
 */
export async function handleGoogleSignIn(
  signIn: SignInResource | undefined | null,
  redirectUrl = "/sso-callback",
  redirectUrlComplete = "/"
) {
  if (!signIn) {
    throw new Error("Sign in not loaded");
  }

  await signIn.authenticateWithRedirect({
    strategy: "oauth_google",
    redirectUrl,
    redirectUrlComplete,
  });
}

/**
 * Handle email/password sign up with Clerk
 */
export async function handleEmailSignUp(
  signUp: SignUpResource | undefined | null,
  setActive: ((params: { session: string | null }) => Promise<void>) | undefined,
  email: string,
  password: string,
  fullName: string
) {
  if (!signUp) {
    throw new Error("Sign up not loaded");
  }

  const [firstName, ...lastNameParts] = fullName.trim().split(" ");
  const lastName = lastNameParts.join(" ");

  const result = await signUp.create({
    emailAddress: email,
    password,
    firstName,
    lastName,
  });

  if (result.status === "complete" && setActive) {
    await setActive({ session: result.createdSessionId });
  }

  return result;
}

/**
 * Handle Google OAuth sign up
 */
export async function handleGoogleSignUp(
  signUp: SignUpResource | undefined | null,
  redirectUrl = "/sso-callback",
  redirectUrlComplete = "/"
) {
  if (!signUp) {
    throw new Error("Sign up not loaded");
  }

  await signUp.authenticateWithRedirect({
    strategy: "oauth_google",
    redirectUrl,
    redirectUrlComplete,
  });
}

/**
 * Extract error message from Clerk error object
 */
export function getClerkErrorMessage(err: unknown): string {
  const clerkError = err as ClerkError;
  return clerkError.errors?.[0]?.message || "Une erreur est survenue";
}
