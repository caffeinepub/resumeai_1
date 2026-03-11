import { useInternetIdentity } from "./useInternetIdentity";

export function useAuth() {
  const {
    identity,
    login,
    clear,
    isLoggingIn,
    isLoginSuccess,
    isInitializing,
  } = useInternetIdentity();

  const isAuthenticated =
    isLoginSuccess || (!!identity && !identity.getPrincipal().isAnonymous());
  const principal = identity?.getPrincipal().toString() ?? "";

  return {
    isAuthenticated,
    isInitializing,
    isLoggingIn,
    login,
    logout: clear,
    principal,
    identity,
  };
}
