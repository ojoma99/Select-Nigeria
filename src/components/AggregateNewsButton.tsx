"use client";

import { useState } from "react";
import { RefreshCw } from "lucide-react";
import { ButtonLink } from "./Button";
import { triggerNewsAggregation } from "@/app/actions/news-actions";

export function AggregateNewsButton() {
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const handleAggregate = async () => {
    setIsLoading(true);
    setMessage(null);

    try {
      const result = await triggerNewsAggregation();
      
      if (result.success) {
        setMessage(`✓ Successfully aggregated ${result.count} articles`);
        // Refresh the page after a short delay
        setTimeout(() => {
          window.location.reload();
        }, 2000);
      } else {
        setMessage(`✗ Error: ${result.error || "Failed to aggregate news"}`);
      }
    } catch (error) {
      setMessage(`✗ Error: ${error instanceof Error ? error.message : "Unknown error"}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-2">
      <button
        onClick={handleAggregate}
        disabled={isLoading}
        className="inline-flex items-center gap-2 rounded-full bg-emerald px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald/90 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <RefreshCw
          className={`h-4 w-4 ${isLoading ? "animate-spin" : ""}`}
        />
        {isLoading ? "Aggregating..." : "Aggregate News Now"}
      </button>
      {message && (
        <div
          className={`text-xs ${
            message.startsWith("✓")
              ? "text-emerald"
              : "text-red-500"
          }`}
        >
          {message}
        </div>
      )}
    </div>
  );
}
