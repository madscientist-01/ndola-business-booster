"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Home() {
  const [placeId, setPlaceId] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleGenerate = async () => {
    if (!placeId) return;
    setIsLoading(true);
    setResult(null);

    const { generateBusinessPage } = await import("@/app/actions");
    const response = await generateBusinessPage(placeId);

    setIsLoading(false);

    if (response.success && response.data) {
      setResult(response.data);
    } else {
      alert(`Error: ${response.error || "Something went wrong."}`);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-lg border-slate-200">
        <CardHeader className="space-y-1 text-center pb-6">
          <CardTitle className="text-2xl font-bold text-slate-900">
            Ndola Business Booster
          </CardTitle>
          <p className="text-sm text-slate-600 font-medium">
            Turn your Google Maps listing into a professional web presence
          </p>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="space-y-2">
            <label htmlFor="place-id" className="text-sm font-medium text-slate-700">
              Google Maps Place ID
            </label>
            <Input
              id="place-id"
              placeholder="Paste your Google Maps Place ID here"
              value={placeId}
              onChange={(e) => setPlaceId(e.target.value)}
              className="bg-white border-slate-300 focus-visible:ring-blue-600"
            />
            <p className="text-xs text-slate-400 leading-relaxed">
              * You can find this ID by viewing your business on Google Maps and copying it from the URL.
            </p>
          </div>

          <Button
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium transition-all"
            onClick={handleGenerate}
            disabled={isLoading}
          >
            {isLoading ? "Generating..." : "Create Professional Website"}
          </Button>
        </CardContent>
      </Card>

      {result && (
        <Card className="w-full max-w-md mt-6 shadow-lg border-slate-200 animate-in fade-in zoom-in duration-300">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-slate-900">
              {result.businessName}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-slate-700 text-sm leading-relaxed">
              {result.aiDescription}
            </p>
            <div className="flex flex-col gap-2 pt-2 border-t border-slate-100">
              <Button variant="outline" className="w-full border-green-600 text-green-700 hover:bg-green-50 hover:text-green-800">
                Chat on WhatsApp
              </Button>
              <Button variant="outline" className="w-full border-blue-600 text-blue-700 hover:bg-blue-50 hover:text-blue-800">
                Get Directions
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </main>
  );
}
