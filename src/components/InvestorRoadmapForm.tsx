"use client";

import { useState } from "react";
import { Check, ChevronRight, ChevronLeft, ArrowRight, Building2, FileCheck, Gift, CheckCircle2 } from "lucide-react";
import { Card } from "./Card";
import { ButtonLink } from "./Button";
import type { Sector, RegulatoryRequirement, TaxBreak } from "@/data/investor-roadmap";
import { investorRoadmaps } from "@/data/investor-roadmap";

interface InvestorRoadmapFormProps {
  className?: string;
}

export function InvestorRoadmapForm({ className }: InvestorRoadmapFormProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedSector, setSelectedSector] = useState<Sector | null>(null);
  const [checkedRequirements, setCheckedRequirements] = useState<Set<string>>(new Set());

  const totalSteps = 4;
  const roadmap = selectedSector ? investorRoadmaps[selectedSector] : null;

  const handleSectorSelect = (sector: Sector) => {
    setSelectedSector(sector);
    setCheckedRequirements(new Set());
  };

  const handleRequirementToggle = (id: string) => {
    const newChecked = new Set(checkedRequirements);
    if (newChecked.has(id)) {
      newChecked.delete(id);
    } else {
      newChecked.add(id);
    }
    setCheckedRequirements(newChecked);
  };

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleReset = () => {
    setCurrentStep(1);
    setSelectedSector(null);
    setCheckedRequirements(new Set());
  };

  // Step 1: Sector Selection
  const renderSectorSelection = () => {
    const sectors: Sector[] = ["Agriculture", "Energy", "Tech", "Infrastructure", "Manufacturing"];

    return (
      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold text-ink dark:text-foreground">
            Select Your Investment Sector
          </h3>
          <p className="mt-2 text-sm text-muted">
            Choose the sector that best matches your investment focus
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {sectors.map((sector) => {
            const isSelected = selectedSector === sector;
            return (
              <button
                key={sector}
                onClick={() => handleSectorSelect(sector)}
                className={`rounded-xl border-2 p-6 text-left transition-all hover:scale-105 ${
                  isSelected
                    ? "border-emerald bg-emerald/10 ring-2 ring-emerald/20"
                    : "border-black/10 bg-white/70 hover:border-emerald/30 dark:border-white/10 dark:bg-white/[0.03]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="text-base font-semibold text-ink dark:text-foreground">
                    {sector}
                  </div>
                  {isSelected && (
                    <CheckCircle2 className="h-5 w-5 text-emerald" />
                  )}
                </div>
                {roadmap && isSelected && (
                  <div className="mt-2 text-xs text-muted">
                    Estimated timeline: {roadmap.estimatedTimeline}
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  // Step 2: Regulatory Requirements
  const renderRegulatoryRequirements = () => {
    if (!roadmap) return null;

    const requirementsByCategory = roadmap.regulatoryRequirements.reduce(
      (acc, req) => {
        if (!acc[req.category]) {
          acc[req.category] = [];
        }
        acc[req.category].push(req);
        return acc;
      },
      {} as Record<string, RegulatoryRequirement[]>
    );

    return (
      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold text-ink dark:text-foreground">
            Regulatory Requirements Checklist
          </h3>
          <p className="mt-2 text-sm text-muted">
            Review and track your regulatory compliance requirements
          </p>
        </div>

        <div className="space-y-6">
          {Object.entries(requirementsByCategory).map(([category, requirements]) => (
            <div key={category}>
              <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-ink dark:text-foreground">
                <FileCheck className="h-4 w-4 text-emerald" />
                {category}
              </div>
              <div className="space-y-3">
                {requirements.map((req) => {
                  const isChecked = checkedRequirements.has(req.id);
                  return (
                    <label
                      key={req.id}
                      className={`flex cursor-pointer items-start gap-3 rounded-xl border-2 p-4 transition-all ${
                        isChecked
                          ? "border-emerald/30 bg-emerald/5"
                          : "border-black/10 bg-white/70 hover:border-emerald/20 dark:border-white/10 dark:bg-white/[0.03]"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => handleRequirementToggle(req.id)}
                        className="mt-1 h-5 w-5 rounded border-2 border-black/20 text-emerald focus:ring-emerald/20 dark:border-white/20"
                      />
                      <div className="flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-semibold text-ink dark:text-foreground">
                                {req.title}
                              </span>
                              {req.required && (
                                <span className="rounded-full bg-red-500/10 px-2 py-0.5 text-xs font-semibold text-red-500 ring-1 ring-red-500/20">
                                  Required
                                </span>
                              )}
                            </div>
                            <p className="mt-1 text-xs text-muted">{req.description}</p>
                            <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-muted">
                              <span>Agency: {req.agency}</span>
                              <span>•</span>
                              <span>Timeline: {req.timeline}</span>
                            </div>
                          </div>
                          {isChecked && (
                            <Check className="h-5 w-5 shrink-0 text-emerald" />
                          )}
                        </div>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-xl bg-emerald/10 p-4 text-sm text-ink ring-1 ring-emerald/20 dark:text-foreground">
          <div className="font-semibold">Progress</div>
          <div className="mt-1">
            {checkedRequirements.size} of {roadmap.regulatoryRequirements.length}{" "}
            requirements checked
          </div>
        </div>
      </div>
    );
  };

  // Step 3: Tax Breaks
  const renderTaxBreaks = () => {
    if (!roadmap) return null;

    const taxBreaksByCategory = roadmap.taxBreaks.reduce(
      (acc, taxBreak) => {
        if (!acc[taxBreak.category]) {
          acc[taxBreak.category] = [];
        }
        acc[taxBreak.category].push(taxBreak);
        return acc;
      },
      {} as Record<string, TaxBreak[]>
    );

    return (
      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold text-ink dark:text-foreground">
            Available Tax Breaks & Incentives
          </h3>
          <p className="mt-2 text-sm text-muted">
            Explore tax incentives and benefits available for your sector
          </p>
        </div>

        <div className="space-y-6">
          {Object.entries(taxBreaksByCategory).map(([category, taxBreaks]) => (
            <div key={category}>
              <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-ink dark:text-foreground">
                <Gift className="h-4 w-4 text-emerald" />
                {category}
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                {taxBreaks.map((taxBreak) => (
                  <Card key={taxBreak.id} className="p-5">
                    <div className="text-sm font-semibold text-ink dark:text-foreground">
                      {taxBreak.title}
                    </div>
                    <p className="mt-2 text-xs text-muted">{taxBreak.description}</p>
                    <div className="mt-4 space-y-2">
                      <div className="rounded-lg bg-emerald/10 p-2 ring-1 ring-emerald/20">
                        <div className="text-xs font-semibold text-emerald">Benefit</div>
                        <div className="mt-1 text-sm text-ink dark:text-foreground">
                          {taxBreak.benefit}
                        </div>
                      </div>
                      <div className="text-xs text-muted">
                        <div className="font-semibold">Duration: {taxBreak.duration}</div>
                        <div className="mt-2">
                          <div className="font-semibold">Eligibility:</div>
                          <ul className="mt-1 space-y-1">
                            {taxBreak.eligibility.map((item, idx) => (
                              <li key={idx} className="flex items-start gap-2">
                                <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-emerald" />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // Step 4: Summary
  const renderSummary = () => {
    if (!roadmap) return null;

    return (
      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold text-ink dark:text-foreground">
            Your Investment Roadmap Summary
          </h3>
          <p className="mt-2 text-sm text-muted">
            Review your selected sector and key information
          </p>
        </div>

        <Card className="p-6">
          <div className="mb-4 flex items-center gap-3">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald/10 ring-1 ring-emerald/20">
              <Building2 className="h-5 w-5 text-emerald" />
            </div>
            <div>
              <div className="text-sm font-semibold text-ink dark:text-foreground">
                Selected Sector
              </div>
              <div className="text-lg font-semibold text-emerald">{selectedSector}</div>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-xl bg-white/70 p-4 ring-1 ring-black/5 dark:bg-white/[0.03] dark:ring-white/10">
              <div className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                Estimated Timeline
              </div>
              <div className="mt-1 text-base font-semibold text-ink dark:text-foreground">
                {roadmap.estimatedTimeline}
              </div>
            </div>
            <div className="rounded-xl bg-white/70 p-4 ring-1 ring-black/5 dark:bg-white/[0.03] dark:ring-white/10">
              <div className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                Regulatory Requirements
              </div>
              <div className="mt-1 text-base font-semibold text-ink dark:text-foreground">
                {roadmap.regulatoryRequirements.length} items
              </div>
            </div>
            <div className="rounded-xl bg-white/70 p-4 ring-1 ring-black/5 dark:bg-white/[0.03] dark:ring-white/10">
              <div className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                Tax Breaks Available
              </div>
              <div className="mt-1 text-base font-semibold text-ink dark:text-foreground">
                {roadmap.taxBreaks.length} incentives
              </div>
            </div>
            <div className="rounded-xl bg-white/70 p-4 ring-1 ring-black/5 dark:bg-white/[0.03] dark:ring-white/10">
              <div className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                Requirements Completed
              </div>
              <div className="mt-1 text-base font-semibold text-ink dark:text-foreground">
                {checkedRequirements.size} / {roadmap.regulatoryRequirements.length}
              </div>
            </div>
          </div>

          {roadmap.keyContacts.length > 0 && (
            <div className="mt-6">
              <div className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                Key Contacts
              </div>
              <div className="mt-3 space-y-2">
                {roadmap.keyContacts.map((contact, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg bg-white/70 p-3 text-sm ring-1 ring-black/5 dark:bg-white/[0.03] dark:ring-white/10"
                  >
                    <div className="font-semibold text-ink dark:text-foreground">
                      {contact.agency}
                    </div>
                    <div className="mt-1 text-xs text-muted">{contact.contact}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </Card>

        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/contact" variant="primary" className="flex-1">
            Contact an Advisor <ArrowRight className="h-4 w-4" />
          </ButtonLink>
          <button
            onClick={handleReset}
            className="rounded-full border-2 border-black/10 bg-white/70 px-6 py-3 text-sm font-semibold text-ink transition hover:bg-black/[0.03] dark:border-white/10 dark:bg-white/[0.03] dark:text-foreground dark:hover:bg-white/[0.04]"
          >
            Start New Roadmap
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className={className}>
      <Card className="p-6 md:p-8">
        {/* Step Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {[1, 2, 3, 4].map((step) => (
              <div key={step} className="flex flex-1 items-center">
                <div className="flex flex-1 items-center">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-full border-2 font-semibold transition-all ${
                      step === currentStep
                        ? "border-emerald bg-emerald text-white"
                        : step < currentStep
                        ? "border-emerald bg-emerald/10 text-emerald"
                        : "border-black/20 bg-white/70 text-muted dark:border-white/20 dark:bg-white/[0.03]"
                    }`}
                  >
                    {step < currentStep ? (
                      <Check className="h-5 w-5" />
                    ) : (
                      step
                    )}
                  </div>
                  {step < totalSteps && (
                    <div
                      className={`h-0.5 flex-1 ${
                        step < currentStep ? "bg-emerald" : "bg-black/10 dark:bg-white/10"
                      }`}
                    />
                  )}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 flex justify-between text-xs text-muted">
            <span>Sector</span>
            <span>Requirements</span>
            <span>Tax Breaks</span>
            <span>Summary</span>
          </div>
        </div>

        {/* Step Content */}
        <div className="min-h-[400px]">
          {currentStep === 1 && renderSectorSelection()}
          {currentStep === 2 && renderRegulatoryRequirements()}
          {currentStep === 3 && renderTaxBreaks()}
          {currentStep === 4 && renderSummary()}
        </div>

        {/* Navigation Buttons */}
        <div className="mt-8 flex items-center justify-between border-t border-black/5 pt-6 dark:border-white/10">
          <button
            onClick={handlePrevious}
            disabled={currentStep === 1}
            className="flex items-center gap-2 rounded-full border-2 border-black/10 bg-white/70 px-4 py-2 text-sm font-semibold text-ink transition disabled:opacity-50 disabled:cursor-not-allowed hover:bg-black/[0.03] dark:border-white/10 dark:bg-white/[0.03] dark:text-foreground dark:hover:bg-white/[0.04]"
          >
            <ChevronLeft className="h-4 w-4" />
            Previous
          </button>

          {currentStep < totalSteps ? (
            <button
              onClick={handleNext}
              disabled={
                (currentStep === 1 && !selectedSector) ||
                (currentStep === 2 && checkedRequirements.size === 0)
              }
              className="flex items-center gap-2 rounded-full bg-emerald px-6 py-2 text-sm font-semibold text-white transition disabled:opacity-50 disabled:cursor-not-allowed hover:bg-emerald/90"
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </button>
          ) : null}
        </div>
      </Card>
    </div>
  );
}
