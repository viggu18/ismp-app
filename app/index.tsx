import { Redirect } from 'expo-router';
import { useAuthStore } from '../src/store/auth.store';

export default function Index() {
  const { isAuthenticated, user } = useAuthStore();

  if (!isAuthenticated) {
    return <Redirect href="/(auth)/onboarding" />;
  }

  if (user?.role === 'HIRER') {
    return <Redirect href="/(hirer)/discover" />;
  }

  return <Redirect href="/(influencer)/explore" />;
}
