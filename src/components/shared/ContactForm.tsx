"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import WhatsAppCTA from "@/components/shared/WhatsAppCTA";
import { WHATSAPP_MESSAGES } from "@/data/portfolio";

const projectTypes = [
  'Business Website',
  'Custom Web Application',
  'SaaS / MVP',
  'E-commerce',
  'React / Next.js',
  'Mobile App',
  'Flutter',
  'Other',
] as const;

const budgetRanges = [
  'Under ₹50,000 / Under $600',
  '₹50,000 – ₹1,50,000 / $600 – $1,800',
  '₹1,50,000 – ₹3,50,000 / $1,800 – $4,500',
  '₹3,50,000+ / $4,500+',
  'Not sure yet',
] as const;

const timelines = [
  'Less than 1 month',
  '1–3 months',
  '3–6 months',
  '6+ months',
  'Flexible',
] as const;

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Please enter a valid email address."),
  location: z.string().optional(),
  projectType: z.string().min(1, "Please select a project type."),
  budget: z.string().optional(),
  timeline: z.string().optional(),
  requirements: z.string().min(10, "Please describe your project in at least 10 characters."),
});

type ContactValues = z.infer<typeof contactSchema>;

interface ProjectEnquiryFormProps {
  className?: string;
}

export default function ProjectEnquiryForm({ className }: ProjectEnquiryFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactValues) => {
    setIsSubmitting(true);
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "036f060f-e613-4017-be1b-32ba15804791",
          ...data,
          from_name: data.name,
          subject: `Project Enquiry: ${data.projectType} — ${data.name}`,
        }),
      });

      const result = await response.json();
      if (result.success) {
        setIsSuccess(true);
        reset();
        toast({
          variant: "success",
          title: "Enquiry sent",
          description: "Thank you. I will review your project details and reply shortly.",
        });
      } else {
        throw new Error();
      }
    } catch {
      toast({
        title: "Submission failed",
        description: "Could not send your enquiry. Please try again or reach out on WhatsApp.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="text-center py-8 space-y-6">
        <div className="w-12 h-12 rounded-xl bg-[#1a1e28] border border-white/[0.08] flex items-center justify-center mx-auto">
          <Send className="h-5 w-5 text-[#4cc38a]" strokeWidth={1.5} />
        </div>
        <div>
          <h3 className="text-xl font-semibold font-headline text-[#eef0f5] mb-2">Enquiry sent</h3>
          <p className="text-[#a3a9b8] text-sm md:text-base">
            Thank you. I will review your project details and reply shortly.
          </p>
        </div>
        <div className="space-y-3">
          <p className="text-xs text-[#7a8296]">Prefer an immediate reply?</p>
          <WhatsAppCTA
            text="Continue on WhatsApp"
            message={WHATSAPP_MESSAGES.general}
            variant="outline"
            size="md"
            id="form-success-whatsapp"
          />
        </div>
        <button
          type="button"
          onClick={() => setIsSuccess(false)}
          className="text-sm text-[#7a8296] hover:text-[#eef0f5] transition-colors underline underline-offset-4"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  const inputStyles =
    "w-full bg-[#1a1e28] border border-white/[0.08] rounded-lg px-4 py-3 text-[#eef0f5] placeholder:text-[#7a8296] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors text-sm";
  const selectStyles =
    "w-full bg-[#1a1e28] border border-white/[0.08] rounded-lg px-4 py-3 text-[#eef0f5] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors text-sm appearance-none cursor-pointer";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={`space-y-4 text-left ${className || ''}`} noValidate>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="name" className="text-sm font-medium text-[#a3a9b8]">Full Name *</label>
          <input
            id="name"
            {...register("name")}
            className={inputStyles}
            placeholder="Your name"
            autoComplete="name"
          />
          {errors.name && <p className="text-[#e5484d] text-xs mt-1" role="alert">{errors.name.message}</p>}
        </div>
        <div className="space-y-1.5">
          <label htmlFor="email" className="text-sm font-medium text-[#a3a9b8]">Email Address *</label>
          <input
            id="email"
            type="email"
            {...register("email")}
            className={inputStyles}
            placeholder="you@example.com"
            autoComplete="email"
          />
          {errors.email && <p className="text-[#e5484d] text-xs mt-1" role="alert">{errors.email.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="projectType" className="text-sm font-medium text-[#a3a9b8]">Project Type *</label>
          <select
            id="projectType"
            {...register("projectType")}
            className={selectStyles}
            defaultValue=""
          >
            <option value="" disabled className="bg-[#11141c] text-[#7a8296]">Select project type</option>
            {projectTypes.map((type) => (
              <option key={type} value={type} className="bg-[#11141c] text-[#eef0f5]">{type}</option>
            ))}
          </select>
          {errors.projectType && <p className="text-[#e5484d] text-xs mt-1" role="alert">{errors.projectType.message}</p>}
        </div>
        <div className="space-y-1.5">
          <label htmlFor="location" className="text-sm font-medium text-[#a3a9b8]">City / Country</label>
          <input
            id="location"
            {...register("location")}
            className={inputStyles}
            placeholder="Pune, Nashik, Dubai, London, US"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="budget" className="text-sm font-medium text-[#a3a9b8]">Budget Range</label>
          <select
            id="budget"
            {...register("budget")}
            className={selectStyles}
            defaultValue=""
          >
            <option value="" className="bg-[#11141c] text-[#7a8296]">Select budget range</option>
            {budgetRanges.map((range) => (
              <option key={range} value={range} className="bg-[#11141c] text-[#eef0f5]">{range}</option>
            ))}
          </select>
        </div>
        <div className="space-y-1.5">
          <label htmlFor="timeline" className="text-sm font-medium text-[#a3a9b8]">Timeline</label>
          <select
            id="timeline"
            {...register("timeline")}
            className={selectStyles}
            defaultValue=""
          >
            <option value="" className="bg-[#11141c] text-[#7a8296]">Select timeline</option>
            {timelines.map((t) => (
              <option key={t} value={t} className="bg-[#11141c] text-[#eef0f5]">{t}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="requirements" className="text-sm font-medium text-[#a3a9b8]">Project Requirements *</label>
        <textarea
          id="requirements"
          {...register("requirements")}
          rows={4}
          className={`${inputStyles} resize-none`}
          placeholder="What needs to be built, who it is for, and any key integrations"
        />
        {errors.requirements && <p className="text-[#e5484d] text-xs mt-1" role="alert">{errors.requirements.message}</p>}
      </div>

      <Button
        disabled={isSubmitting}
        type="submit"
        className="w-full h-11 rounded-lg bg-[#eef0f5] hover:bg-white text-[#0b0d14] font-medium transition-colors duration-150 active:scale-[0.98] text-sm"
      >
        {isSubmitting ? (
          <Loader2 className="animate-spin h-4 w-4" />
        ) : (
          <span className="flex items-center justify-center gap-2">
            <span>Send Project Enquiry</span>
            <Send className="h-4 w-4" strokeWidth={1.5} />
          </span>
        )}
      </Button>
    </form>
  );
}
