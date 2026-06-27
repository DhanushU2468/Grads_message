import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { findUserByUsername } from '../data/friends';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('friendship-portal-user');
      if (stored) {
        setUser(JSON.parse(stored));
      }
    } catch {
      // ignore storage issues
    } finally {
      setIsLoading(false);
    }
  }, []);

  const login = async (username, password) => {
    if (!username?.trim() || !password?.trim()) {
      return { success: false, message: 'Please enter your details.' };
    }

    const matchedUser = findUserByUsername(username);

    if (!matchedUser || matchedUser.password !== password.trim()) {
      return { success: false, message: 'Invalid username or password.' };
    }

    const nextUser = {
      id: `${matchedUser.username}-${Date.now()}`,
      username: matchedUser.username,
      displayName: matchedUser.displayName,
      avatar: matchedUser.avatar,
      emoji: matchedUser.emoji,
      role: matchedUser.role,
      color: matchedUser.color,
      letter: matchedUser.letter,
    };

    setUser(nextUser);
    localStorage.setItem('friendship-portal-user', JSON.stringify(nextUser));
    return { success: true, user: nextUser };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('friendship-portal-user');
  };

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isLoading,
      login,
      logout,
    }),
    [user, isLoading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
