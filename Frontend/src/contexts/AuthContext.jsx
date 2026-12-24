import { createContext } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

const Roles = ["student", "parent", "staff", "admin"];

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [storedUser, setUser] = useLocalStorage("dan-academy-user", null);

  const user =
    storedUser && Roles.includes(storedUser.role) ? storedUser : null;
  // tempory data
  const login = async ({ role = "student" } = {}) => {
    const mockUser = { id: 1, name: `Test ${role}`, role };
    setUser(mockUser);
    return mockUser;
  };
  const logout = () => setUser(null);
  return (
    <AuthContext.Provider
      value={{
        user,
        role: user?.role ?? null,
        isAuthenticated: user !== null,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
