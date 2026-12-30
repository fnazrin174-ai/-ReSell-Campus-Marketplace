import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { STORAGE_KEYS } from '../config/constants';
import { SEED_USERS, stripPassword } from '../data/seedUsers';
import { generateId } from '../utils/formatters';
import { readStorage, removeStorage, writeStorage } from '../utils/storage';

const AuthContext = createContext(null);

function loadUsers() {
  const existing = readStorage(STORAGE_KEYS.USERS, null);
  if (Array.isArray(existing) && existing.length > 0) {
    return existing;
  }
  writeStorage(STORAGE_KEYS.USERS, SEED_USERS);
  return SEED_USERS;
}

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(loadUsers);
  const [currentUser, setCurrentUser] = useState(() => {
    const session = readStorage(STORAGE_KEYS.SESSION, null);
    if (!session?.userId) return null;
    const found = loadUsers().find((u) => u.id === session.userId);
    return found ? stripPassword(found) : null;
  });

  useEffect(() => {
    writeStorage(STORAGE_KEYS.USERS, users);
  }, [users]);

  const login = useCallback(
    ({ email, password }) => {
      const normalized = String(email || '').trim().toLowerCase();
      const match = users.find((u) => u.email.toLowerCase() === normalized);
      if (!match) {
        return {
          ok: false,
          error: 'No demo account found with that email. Try signing up or use the demo account below.',
        };
      }
      if (match.password !== password) {
        return {
          ok: false,
          error: 'Incorrect password for this demo account.',
        };
      }
      const safeUser = stripPassword(match);
      setCurrentUser(safeUser);
      writeStorage(STORAGE_KEYS.SESSION, { userId: match.id, loggedInAt: new Date().toISOString() });
      return { ok: true, user: safeUser };
    },
    [users]
  );

  const signup = useCallback(
    ({ name, email, campusYear, department, dorm = '', phone = '', password }) => {
      const normalized = String(email || '').trim().toLowerCase();
      const exists = users.some((u) => u.email.toLowerCase() === normalized);
      if (exists) {
        return {
          ok: false,
          error: 'An account with this email already exists. Please log in instead.',
        };
      }
      const newUser = {
        id: generateId('user'),
        name: name.trim(),
        email: normalized,
        password,
        campusYear,
        department: department.trim(),
        dorm: dorm.trim(),
        phone: phone.trim(),
        bio: '',
        joinedAt: new Date().toISOString(),
        verified: false,
        rating: 5.0,
        completedSales: 0,
      };
      const updated = [newUser, ...users];
      setUsers(updated);
      writeStorage(STORAGE_KEYS.USERS, updated);

      const safeUser = stripPassword(newUser);
      setCurrentUser(safeUser);
      writeStorage(STORAGE_KEYS.SESSION, { userId: newUser.id, loggedInAt: new Date().toISOString() });
      return { ok: true, user: safeUser };
    },
    [users]
  );

  const logout = useCallback(() => {
    setCurrentUser(null);
    removeStorage(STORAGE_KEYS.SESSION);
  }, []);

  const updateProfile = useCallback(
    (updates) => {
      if (!currentUser) return { ok: false, error: 'You must be logged in.' };
      const updatedUsers = users.map((u) =>
        u.id === currentUser.id
          ? {
              ...u,
              name: updates.name?.trim() || u.name,
              campusYear: updates.campusYear ?? u.campusYear,
              department: updates.department?.trim() ?? u.department,
              dorm: updates.dorm?.trim() ?? u.dorm,
              phone: updates.phone?.trim() ?? u.phone,
              bio: updates.bio?.trim() ?? u.bio,
            }
          : u
      );
      setUsers(updatedUsers);
      const updatedMatch = updatedUsers.find((u) => u.id === currentUser.id);
      const safeUser = stripPassword(updatedMatch);
      setCurrentUser(safeUser);
      return { ok: true, user: safeUser };
    },
    [currentUser, users]
  );

  const value = useMemo(
    () => ({
      user: currentUser,
      isAuthenticated: Boolean(currentUser),
      login,
      signup,
      logout,
      updateProfile,
    }),
    [currentUser, login, signup, logout, updateProfile]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
