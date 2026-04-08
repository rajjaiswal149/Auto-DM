/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import Layout from "./components/Layout";
import LoginPage from "./pages/LoginPage";
import Dashboard from "./pages/Dashboard";
import AutoDMSettings from "./pages/AutoDMSettings";
import ChatInbox from "./pages/ChatInbox";
import Analytics from "./pages/Analytics";
import SettingsPage from "./pages/SettingsPage";
import { Toaster } from "@/components/ui/sonner";
import { auth } from "./lib/firebase";
import { onAuthStateChanged, User } from "firebase/auth";

export default function App() {
  const [user, setUser] = React.useState<User | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [activePage, setActivePage] = React.useState("dashboard");

  React.useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-purple-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) {
    return (
      <>
        <LoginPage />
        <Toaster />
      </>
    );
  }

  const renderPage = () => {
    switch (activePage) {
      case "dashboard":
        return <Dashboard />;
      case "auto-dm":
        return <AutoDMSettings />;
      case "inbox":
        return <ChatInbox />;
      case "analytics":
        return <Analytics />;
      case "settings":
        return <SettingsPage />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <Layout activePage={activePage} setActivePage={setActivePage}>
      {renderPage()}
      <Toaster />
    </Layout>
  );
}

