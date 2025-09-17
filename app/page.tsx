"use client";

import React from "react";
import { MetricCard } from "@/components/MetricCard";
import { TrendingUp, TrendingDown } from "lucide-react";

export default function Page() {
  return (
    <main className="min-h-screen bg-gray-50 p-10">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <MetricCard
          title="Revenue"
          value="$12,340"
          change="+12%"
          icon={<TrendingUp className="h-5 w-5" />}
          trend="up"
        />
        <MetricCard
          title="Expenses"
          value="$7,210"
          change="-5%"
          icon={<TrendingDown className="h-5 w-5" />}
          trend="down"
        />
        <MetricCard
          title="Users"
          value="1,245"
          change="+2%"
          icon={<TrendingUp className="h-5 w-5" />}
          trend="up"
        />
      </div>
    </main>
  );
}
