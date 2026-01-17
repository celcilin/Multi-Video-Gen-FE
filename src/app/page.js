"use client"; // Required for useState in Next.js App Router
import React, { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import DashboardContent from "@/components/DashboardContent"; // Your Analytics page
import ShortsContent from "@/components/ShortsContent"; // Your 9:16 Shorts page
import SettingsContent from "@/components/SettingsContent";

export default function DashboardPage() {
  // Use state to track which tab is active
  const [activeTab, setActiveTab] = useState("Overview");

  return (
    <DashboardLayout activeTab={activeTab} setActiveTab={setActiveTab}>
      {/* Conditional Rendering based on sidebar selection */}
      {activeTab === "Overview" && <DashboardContent />}

      {activeTab === "Customers" && <ShortsContent />}

      {/* Placeholder for other tabs */}
      {activeTab === "Products" && (
        <div className="p-8 text-center text-muted-foreground">
          Product Management coming soon...
        </div>
      )}
      {activeTab === "Settings" && <SettingsContent />}
    </DashboardLayout>
  );
}
