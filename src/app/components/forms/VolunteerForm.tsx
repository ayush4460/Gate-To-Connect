"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Input from "@/components/ui/Input.tsx";
import Button from "@/components/ui/Button.tsx";
import Toast from "@/components/ui/Toast.tsx";

const volunteerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
  experience: z.string().min(10, "Please describe your experience"),
  availability: z.string().min(3, "Please specify your availability"),
});

type VolunteerFormData = z.infer<typeof volunteerSchema>;

export default function VolunteerForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastType, setToastType] = useState<"success" | "error">("success");

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<VolunteerFormData>({
    resolver: zodResolver(volunteerSchema),
  });

  const onSubmit = async (data: VolunteerFormData) => {
    setIsSubmitting(true);
    try {
      // API call simulation
      await new Promise((resolve) => setTimeout(resolve, 1500));
      console.log("Volunteer form data:", data);
      
      setToastMessage("Application submitted successfully!");
      setToastType("success");
      setShowToast(true);
      reset();
    } catch (error) {
      setToastMessage("Failed to submit application. Please try again.");
      setToastType("error");
      setShowToast(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <Input
          label="Full Name"
          placeholder="John Doe"
          {...register("name")}
          error={errors.name?.message}
        />

        <Input
          label="Email Address"
          type="email"
          placeholder="john@example.com"
          {...register("email")}
          error={errors.email?.message}
        />

        <Input
          label="Phone Number"
          type="tel"
          placeholder="+1 (555) 123-4567"
          {...register("phone")}
          error={errors.phone?.message}
        />

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Experience
          </label>
          <textarea
            {...register("experience")}
            placeholder="Tell us about your relevant experience..."
            rows={4}
            className={`w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none transition-all duration-300 ${
              errors.experience ? "border-red-500" : ""
            }`}
          />
          {errors.experience && (
            <p className="mt-2 text-sm text-red-600">{errors.experience.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Availability
          </label>
          <textarea
            {...register("availability")}
            placeholder="When are you available?"
            rows={3}
            className={`w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none transition-all duration-300 ${
              errors.availability ? "border-red-500" : ""
            }`}
          />
          {errors.availability && (
            <p className="mt-2 text-sm text-red-600">{errors.availability.message}</p>
          )}
        </div>

        <Button
          type="submit"
          fullWidth
          disabled={isSubmitting}
          className="disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? "Submitting..." : "Submit Application"}
        </Button>
      </form>

      <Toast
        message={toastMessage}
        type={toastType}
        isVisible={showToast}
        onClose={() => setShowToast(false)}
      />
    </>
  );
}