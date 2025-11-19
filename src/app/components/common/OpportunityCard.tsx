"use client";

import { MapPin, Clock, DollarSign } from "lucide-react";
import Button from "@/components/ui/Button";
import type { Opportunity } from "@/types/opportunity";

interface OpportunityCardProps {
  opportunity: Opportunity;
}

export default function OpportunityCard({ opportunity }: OpportunityCardProps) {
  const categoryColors: Record<string, string> = {
    ENTERTAINMENT: "bg-purple-100 text-purple-700",
    CORPORATE: "bg-blue-100 text-blue-700",
    "FOOD & BEVERAGE": "bg-orange-100 text-orange-700",
  };

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100">
      {/* Image */}
      <div className="relative h-48 bg-gradient-to-br from-indigo-400 to-purple-500 overflow-hidden">
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute top-4 left-4">
          <span className={'px-3 py-1 rounded-full text-xs font-semibold ${categoryColors[opportunity.category]}'}>
            {opportunity.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-3">
          {opportunity.title}
        </h3>

        <div className="space-y-2 mb-4">
          <div className="flex items-center text-gray-600 text-sm">
            <MapPin className="w-4 h-4 mr-2 text-indigo-600" />
            {opportunity.location}
          </div>
          <div className="flex items-center text-gray-600 text-sm">
            <Clock className="w-4 h-4 mr-2 text-indigo-600" />
            {opportunity.duration}
          </div>
          <div className="flex items-center text-gray-600 text-sm">
            <DollarSign className="w-4 h-4 mr-2 text-indigo-600" />
            {opportunity.pay}
          </div>
        </div>

        <Button fullWidth>
          Apply Now
        </Button>
      </div>
    </div>
  );
}