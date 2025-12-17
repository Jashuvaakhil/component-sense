"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { useRouter } from "next/navigation";

// Types
type UserRole = "user" | "admin";

interface User {
    name: string;
    role: UserRole;
}

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    login: (name: string, role: UserRole, secret?: string) => Promise<boolean>;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const router = useRouter();

    // Load from local storage on mount
    useEffect(() => {
        const storedUser = localStorage.getItem("authUser");
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setIsLoading(false);
    }, []);

    const login = async (name: string, role: UserRole, secret?: string): Promise<boolean> => {
        try {
            if (role === "admin") {
                if (secret !== "admin123") {
                    return false;
                }
            } else {
                // User Logic: Check if user exists in "DB"
                const userDbString = localStorage.getItem("user_credentials");
                const userDb: Record<string, string> = userDbString ? JSON.parse(userDbString) : {};

                if (userDb[name]) {
                    // User exists, validate password
                    if (userDb[name] !== secret) {
                        return false; // Wrong password
                    }
                } else {
                    // New user, register automatically
                    if (secret) {
                        userDb[name] = secret;
                        localStorage.setItem("user_credentials", JSON.stringify(userDb));
                    }
                }
            }

            const newUser: User = { name, role };
            setUser(newUser);
            localStorage.setItem("authUser", JSON.stringify(newUser));
            return true;
        } catch (error) {
            return false;
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem("authUser");
        router.push("/login"); // Redirect to login on logout
    };

    return (
        <AuthContext.Provider value={{
            user,
            isAuthenticated: !!user,
            isLoading,
            login,
            logout
        }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}
