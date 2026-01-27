"use client";

import { useState } from "react";
import { X, MapPin, TrendingUp, Building2 } from "lucide-react";
import { Card } from "./Card";
import type { StateData } from "@/data/nigeria-states";
import { nigeriaStates } from "@/data/nigeria-states";

interface NigeriaMapProps {
  className?: string;
}

export function NigeriaMap({ className }: NigeriaMapProps) {
  const [selectedState, setSelectedState] = useState<StateData | null>(null);

  const getLandAvailabilityColor = (availability: string) => {
    switch (availability) {
      case "High":
        return "bg-emerald/20 hover:bg-emerald/30 border-emerald/40";
      case "Medium":
        return "bg-gold/20 hover:bg-gold/30 border-gold/40";
      case "Low":
        return "bg-red-500/20 hover:bg-red-500/30 border-red-500/40";
      default:
        return "bg-emerald/20 hover:bg-emerald/30 border-emerald/40";
    }
  };

  const handleStateClick = (stateId: string) => {
    const state = nigeriaStates[stateId];
    if (state) {
      setSelectedState(state);
    }
  };

  // Group states by region for better organization
  const stateGroups = {
    "South West": ["lagos", "ogun", "oyo", "osun", "ondo", "ekiti"],
    "North Central": ["kwara", "kogi", "benue", "nassarawa", "fct", "plateau", "niger"],
    "North West": ["kaduna", "kano", "katsina", "jigawa", "sokoto", "kebbi", "zamfara"],
    "North East": ["bauchi", "gombe", "yobe", "borno", "adamawa", "taraba"],
    "South South": ["rivers", "bayelsa", "delta", "edo", "akwaibom", "crossriver"],
    "South East": ["anambra", "enugu", "ebonyi", "abia", "imo"],
  };

  return (
    <div className={className}>
      <Card className="p-6">
        <div className="mb-6">
          <h2 className="text-xl font-semibold tracking-tight text-ink dark:text-foreground">
            Interactive Nigeria Investment Map
          </h2>
          <p className="mt-2 text-sm text-muted">
            Click on any state to view investment opportunities, land availability, and key statistics
          </p>
        </div>

        <div className="space-y-6">
          {Object.entries(stateGroups).map(([region, stateIds]) => (
            <div key={region}>
              <h3 className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-muted">
                {region}
              </h3>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                {stateIds.map((stateId) => {
                  const state = nigeriaStates[stateId];
                  if (!state) return null;

                  return (
                    <button
                      key={stateId}
                      onClick={() => handleStateClick(stateId)}
                      className={`rounded-xl border-2 p-4 text-left transition-all hover:scale-105 hover:shadow-md ${
                        selectedState?.id === stateId
                          ? "ring-2 ring-emerald ring-offset-2"
                          : ""
                      } ${getLandAvailabilityColor(state.landAvailability)}`}
                    >
                      <div className="text-sm font-semibold text-ink dark:text-foreground">
                        {state.name}
                      </div>
                      <div className="mt-1 text-xs text-muted">
                        {state.capital}
                      </div>
                      <div className="mt-2">
                        <span
                          className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                            state.landAvailability === "High"
                              ? "bg-emerald/20 text-emerald"
                              : state.landAvailability === "Medium"
                              ? "bg-gold/20 text-gold"
                              : "bg-red-500/20 text-red-500"
                          }`}
                        >
                          {state.landAvailability} Land
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="mt-8 flex flex-wrap items-center gap-4 rounded-xl bg-white/70 p-4 text-xs ring-1 ring-black/5 dark:bg-white/[0.03] dark:ring-white/10">
          <div className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
            Legend:
          </div>
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 rounded border-2 border-emerald/40 bg-emerald/20" />
            <span className="text-muted">High Land Availability</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 rounded border-2 border-gold/40 bg-gold/20" />
            <span className="text-muted">Medium Land Availability</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 rounded border-2 border-red-500/40 bg-red-500/20" />
            <span className="text-muted">Low Land Availability</span>
          </div>
        </div>

        {/* State Details Modal/Popup */}
        {selectedState && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <Card className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto p-8">
              <button
                onClick={() => setSelectedState(null)}
                className="absolute top-4 right-4 rounded-full p-2 text-ink/60 hover:bg-black/5 hover:text-ink dark:text-foreground/60 dark:hover:bg-white/10"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="pr-8">
                <div className="flex items-start gap-4">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-emerald/10 ring-1 ring-emerald/20">
                    <MapPin className="h-6 w-6 text-emerald" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold tracking-tight text-ink dark:text-foreground">
                      {selectedState.name}
                    </h3>
                    <p className="mt-1 text-sm text-muted">
                      Capital: {selectedState.capital}
                    </p>
                  </div>
                </div>

                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  <div className="rounded-xl bg-white/70 p-4 ring-1 ring-black/5 dark:bg-white/[0.03] dark:ring-white/10">
                    <div className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                      Land Area
                    </div>
                    <div className="mt-1 text-lg font-semibold text-ink dark:text-foreground">
                      {selectedState.landArea} km²
                    </div>
                  </div>

                  <div className="rounded-xl bg-white/70 p-4 ring-1 ring-black/5 dark:bg-white/[0.03] dark:ring-white/10">
                    <div className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                      Population
                    </div>
                    <div className="mt-1 text-lg font-semibold text-ink dark:text-foreground">
                      {selectedState.population}
                    </div>
                  </div>

                  <div className="rounded-xl bg-white/70 p-4 ring-1 ring-black/5 dark:bg-white/[0.03] dark:ring-white/10">
                    <div className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                      Land Availability
                    </div>
                    <div className="mt-1">
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-sm font-semibold ${
                          selectedState.landAvailability === "High"
                            ? "bg-emerald/10 text-emerald ring-1 ring-emerald/20"
                            : selectedState.landAvailability === "Medium"
                            ? "bg-gold/15 text-gold ring-1 ring-gold/30"
                            : "bg-red-500/10 text-red-500 ring-1 ring-red-500/20"
                        }`}
                      >
                        {selectedState.landAvailability}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-6">
                  <div className="flex items-center gap-2 text-sm font-semibold text-ink dark:text-foreground">
                    <Building2 className="h-4 w-4 text-emerald" />
                    Major Industries
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {selectedState.majorIndustries.map((industry, idx) => (
                      <span
                        key={idx}
                        className="rounded-full bg-emerald/10 px-3 py-1 text-xs font-medium text-emerald ring-1 ring-emerald/20"
                      >
                        {industry}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6">
                  <div className="flex items-center gap-2 text-sm font-semibold text-ink dark:text-foreground">
                    <TrendingUp className="h-4 w-4 text-emerald" />
                    Investment Opportunities
                  </div>
                  <ul className="mt-3 space-y-2">
                    {selectedState.investmentOpportunities.map((opp, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-sm text-muted"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald" />
                        {opp}
                      </li>
                    ))}
                  </ul>
                </div>

                {selectedState.infrastructure.length > 0 && (
                  <div className="mt-6">
                    <div className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                      Key Infrastructure
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {selectedState.infrastructure.map((infra, idx) => (
                        <span
                          key={idx}
                          className="rounded-full bg-white/70 px-3 py-1 text-xs text-ink/80 ring-1 ring-black/5 dark:bg-white/[0.03] dark:text-foreground/80 dark:ring-white/10"
                        >
                          {infra}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </Card>
          </div>
        )}
      </Card>
    </div>
  );
}
