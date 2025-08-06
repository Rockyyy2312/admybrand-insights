"use client";

import { useEffect, useState } from "react";
import MetricCard from "./components/metric-card";
import UsersBarChart from "./components/users-bar-chart";
import RevenueLineChart from "./components/revenue-line-chart";
import ConversionDonutChart from "./components/conversion-donut-chart";
import CampaignTable from "./components/campaign-table";
import ThemeToggle from "@/components/theme-toggle";
import { Card, CardContent } from "@/components/ui/card";
import {
  DollarSign,
  Users,
  Target,
  TrendingUp,
  TrendingDown,
} from "lucide-react";

export default function DashboardPage() {
  const [metrics, setMetrics] = useState<any[]>([]);
  const [userData, setUserData] = useState<any[]>([]);
  const [revenueData, setRevenueData] = useState<any[]>([]);
  const [conversionData, setConversionData] = useState<any[]>([]);
  const [campaignData, setCampaignData] = useState<any[]>([]);

  // Load metrics
  useEffect(() => {
    fetch("/mock-data/metrics.json")
      .then((res) => res.json())
      .then((data) => setMetrics(data))
      .catch((err) => console.error("Error loading metrics:", err));
  }, []);

  // Load user chart data
  useEffect(() => {
    fetch("/mock-data/users-chart.json")
      .then((res) => res.json())
      .then((data) => setUserData(data))
      .catch((err) => console.error("Error loading user chart:", err));
  }, []);

  // Load revenue chart data
  useEffect(() => {
    fetch("/mock-data/revenue-chart.json")
      .then((res) => res.json())
      .then((data) => setRevenueData(data))
      .catch((err) => console.error("Error loading revenue chart:", err));
  }, []);

  // Load conversion chart data
  useEffect(() => {
    fetch("/mock-data/conversion-chart.json")
      .then((res) => res.json())
      .then((data) => setConversionData(data))
      .catch((err) => console.error("Error loading conversion chart:", err));
  }, []);

  // Load campaign data
  useEffect(() => {
    fetch("/mock-data/campaigns.json")
      .then((res) => res.json())
      .then((data) => setCampaignData(data))
      .catch((err) => console.error("Error loading campaign data:", err));
  }, []);

  // Helper function to get icon
  const getIcon = (name: string) => {
    switch (name.toLowerCase()) {
      case "revenue":
        return <DollarSign className="text-white" />;
      case "users":
        return <Users className="text-white" />;
      case "conversion":
        return <Target className="text-white" />;
      case "growth":
        return <TrendingUp className="text-white" />;
      default:
        return <TrendingDown className="text-white" />;
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header with title and theme toggle */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-fuchsia-600 to-pink-600 text-transparent bg-clip-text">
            ADmyBRAND Insights
          </h1>
          <p className="text-muted-foreground">
            Your comprehensive analytics dashboard
          </p>
        </div>

        {/* Theme Toggle in top right corner */}
        <div className="flex items-center space-x-4">
          <ThemeToggle />
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.isArray(metrics) && metrics.length > 0 ? (
          metrics.map((metric, index) => (
            <MetricCard
              key={index}
              title={metric.title}
              value={metric.value}
              change={metric.change}
              changeType={metric.changeType}
              icon={getIcon(metric.title)}
              delay={index}
              gradient={metric.gradient}
            />
          ))
        ) : (
          <p className="text-muted-foreground col-span-full">
            No metrics data available
          </p>
        )}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardContent className="p-4">
            <h2 className="text-lg font-semibold mb-2">User Distribution</h2>
            {userData.length > 0 ? (
              <UsersBarChart data={userData} />
            ) : (
              <p className="text-muted-foreground">No user data available</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <h2 className="text-lg font-semibold mb-2">Revenue Over Time</h2>
            {revenueData.length > 0 ? (
              <RevenueLineChart data={revenueData} />
            ) : (
              <p className="text-muted-foreground">No revenue data available</p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Conversion Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card>
          <CardContent className="p-4">
            <h2 className="text-lg font-semibold mb-2">Conversion Sources</h2>
            {conversionData.length > 0 ? (
              <ConversionDonutChart data={conversionData} />
            ) : (
              <p className="text-muted-foreground">
                No conversion data available
              </p>
            )}
          </CardContent>
        </Card>

        {/* Campaign Table */}
        <Card>
          <CardContent className="p-4">
            <h2 className="text-lg font-semibold mb-2">Recent Campaigns</h2>
            {campaignData.length > 0 ? (
              <CampaignTable data={campaignData} />
            ) : (
              <p className="text-muted-foreground">
                No campaign data available
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
