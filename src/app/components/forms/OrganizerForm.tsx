"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Input from "@/components/ui/Input.tsx";
import Button from "@/components/ui/Button.tsx";
import Toast from "@/components/ui/Toast.tsx";

const organizerSchema = z.object({
  organizationName: z.string().min(2, "Organization name is required"),
  contactName: z.string().min(2, "Contact name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
  eventType: z.string().min(3, "Event type is required"),
  eventDate: z.string().min(1, "Event date is required"),
  volunteersNeeded: z.string().min(1, "Number of volunteers is required"),
  description: z.string().min(20, "Please provide more details about the event"),
});

type OrganizerFormData = z.infer<typeof organizerSchema>;

export default function OrganizerForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastType, setToastType] = useState<"success" | "error">("success");

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<OrganizerFormData>({
    resolver: zodResolver(organizerSchema),
  });

  const onSubmit = async (data: OrganizerFormData) => {
    setIsSubmitting(true);
    try {
      // API call simulation
      await new Promise((resolve) => setTimeout(resolve, 1500));
      console.log("Organizer form data:", data);
      
      setToastMessage("Event posted successfully!");
      setToastType("success");
      setShowToast(true);
      reset();
    } catch (error) {
      setToastMessage("Failed to post event. Please try again.");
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
          label="Organization Name"
          placeholder="Your Organization"
          {...register("organizationName")}
          error={errors.organizationName?.message}
        />

        <Input
          label="Contact Name"
          placeholder="John Doe"
          {...register("contactName")}
          error={errors.contactName?.message}
        />

        <Input
          label="Email Address"
          type="email"
          placeholder="contact@organization.com"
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

        <Input
          label="Event Type"
          placeholder="Music Festival, Conference, etc."
          {...register("eventType")}
          error={errors.eventType?.message}
        />

        <Input
          label="Event Date"
          type="date"
          {...register("eventDate")}
          error={errors.eventDate?.message}
        />

        <Input
          label="Volunteers Needed"
          type="number"
          placeholder="10"
          {...register("volunteersNeeded")}
          error={errors.volunteersNeeded?.message}
        />

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Event Description
          </label>
          <textarea
            {...register("description")}
            placeholder="Describe your event and what volunteers will do..."
            rows={5}
            className={`w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none transition-all duration-300 ${
              errors.description ? "border-red-500" : ""
            }`}
          />
          {errors.description && (
            <p className="mt-2 text-sm text-red-600">{errors.description.message}</p>
          )}
        </div>

        <Button
          type="submit"
          fullWidth
          disabled={isSubmitting}
          className="disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? "Posting Event..." : "Post Event"}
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