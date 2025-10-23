"use client";

import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { Button } from "@/components/ui/stateful-button";
import { useState } from "react";
import { PlaceholdersAndVanishInput } from "@/components/ui/placeholders-and-vanish-input";

export default function TextGenerateEffectDemo() {
    const [generatedSummary, setGeneratedSummary] = useState("");
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        profession: "",
        experience: "",
        skills: "",
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await fetch("/api/generate", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ formData }),
            });

            const data = await response.json();
            console.log('Response data:', data); // Add logging

            if (!response.ok) {
                throw new Error(data.error || "Failed to generate summary");
            }

            if (data.summary) {
                console.log('Setting summary:', data.summary); // Add logging
                setGeneratedSummary(data.summary);
            } else {
                throw new Error("No summary received from API");
            }
        } catch (error) {
            console.error("Error:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-6 max-w-2xl mx-auto">
            <h1 className="text-2xl font-bold mb-6">Professional Profile Summary Generator</h1>
            
            <PlaceholdersAndVanishInput
                placeholders={[
                    "Enter your name",
                    "Enter your profession",
                    "Years of experience",
                    "Key skills (comma separated)",
                ]}
                onChange={(e) => {
                    const values = e.target.value.split('\n');
                    setFormData({
                        name: values[0] || "",
                        profession: values[1] || "",
                        experience: values[2] || "",
                        skills: values[3] || "",
                    });
                }}
                onSubmit={handleSubmit}
            />

            {loading && (
                <div className="mt-4 text-center">
                    Generating summary...
                </div>
            )}

            {generatedSummary && (
                <div className="mt-10 w-full max-w-2xl mx-auto">
                    <h2 className="text-xl font-semibold mb-4">Generated Summary:</h2>
                    <TextGenerateEffect words={generatedSummary} />
                </div>
            )}
        </div>
    );
}
