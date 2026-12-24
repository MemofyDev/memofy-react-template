export interface User {
  name: string;
  email: string;
}

/** Port: diimplementasikan di infrastructure. */
export interface AuthGateway {
  currentUser(): User | null;
  signIn(email: string, password: string): Promise<User>;
  signOut(): void;
}
