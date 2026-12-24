import { useAuth } from "@clerk/expo";
import { Redirect } from "expo-router";

export default function Index() {
  const { isSignedIn, isLoaded } = useAuth();

  if (!isLoaded) return null;

  // redirect based on auth state
  if (isSignedIn) return <Redirect href="/(root)/(tabs)/home"/>;
  return <Redirect href="/(auth)/sign-up"/>;
}