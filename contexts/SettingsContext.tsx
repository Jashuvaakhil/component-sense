"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface SettingsContextType {
    darkMode: boolean;
    setDarkMode: (value: boolean) => void;
    notifications: boolean;
    setNotifications: (value: boolean) => void;
    autoSave: boolean;
    setAutoSave: (value: boolean) => void;
    currency: string;
    setCurrency: (value: string) => void;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export function SettingsProvider({ children }: { children: ReactNode }) {
    const [darkMode, setDarkModeState] = useState(false);
    const [notifications, setNotificationsState] = useState(true);
    const [autoSave, setAutoSaveState] = useState(true);
    const [currency, setCurrencyState] = useState("INR");
    const [mounted, setMounted] = useState(false);

    // Load settings from localStorage on mount
    useEffect(() => {
        const savedDarkMode = localStorage.getItem("darkMode");
        const savedNotifications = localStorage.getItem("notifications");
        const savedAutoSave = localStorage.getItem("autoSave");
        const savedCurrency = localStorage.getItem("currency");

        if (savedDarkMode !== null) setDarkModeState(JSON.parse(savedDarkMode));
        if (savedNotifications !== null) setNotificationsState(JSON.parse(savedNotifications));
        if (savedAutoSave !== null) setAutoSaveState(JSON.parse(savedAutoSave));
        if (savedCurrency !== null) setCurrencyState(savedCurrency);

        setMounted(true);
    }, []);

    // Apply dark mode to document
    useEffect(() => {
        if (mounted) {
            console.log("SettingsContext: Applying dark mode:", darkMode);
            if (darkMode) {
                document.documentElement.classList.add("dark");
            } else {
                document.documentElement.classList.remove("dark");
            }
        }
    }, [darkMode, mounted]);

    const setDarkMode = (value: boolean) => {
        setDarkModeState(value);
        localStorage.setItem("darkMode", JSON.stringify(value));
    };

    const setNotifications = (value: boolean) => {
        setNotificationsState(value);
        localStorage.setItem("notifications", JSON.stringify(value));
    };

    const setAutoSave = (value: boolean) => {
        setAutoSaveState(value);
        localStorage.setItem("autoSave", JSON.stringify(value));
    };

    const setCurrency = (value: string) => {
        setCurrencyState(value);
        localStorage.setItem("currency", value);
    };

    return (
        <SettingsContext.Provider
            value={{
                darkMode,
                setDarkMode,
                notifications,
                setNotifications,
                autoSave,
                setAutoSave,
                currency,
                setCurrency,
            }}
        >
            {children}
        </SettingsContext.Provider>
    );
}

export function useSettings() {
    const context = useContext(SettingsContext);
    if (context === undefined) {
        throw new Error("useSettings must be used within a SettingsProvider");
    }
    return context;
}
