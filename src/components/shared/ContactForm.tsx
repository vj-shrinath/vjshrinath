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
  'Under ₹50,000',
  '₹50,000 – ₹1,00,000',
  '₹1,00,000 – ₹3,00,000',
  '₹3,00,000+',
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
      } else {
        throw new Error();
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Something went wrong. Please try again or reach out on WhatsApp.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="text-center py-8 space-y-6">
        <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto">
          <Send className="h-7 w-7 text-green-400" />
        </div>
        <div>
          <h3 className="text-2xl font-bold font-headline text-white mb-2">Enquiry Sent!</h3>
          <p className="text-muted-foreground text-lg">Thank you. I&apos;ll review your project details and get back to you soon.</p>
        </div>
        <div className="space-y-3">
          <p className="text-sm text-muted-foreground">Prefer a faster conversation?</p>
          <WhatsAppCTA
            text="Continue on WhatsApp"
            message={WHATSAPP_MESSAGES.general}
            variant="outline"
            size="md"
            id="form-success-whatsapp"
          />
        </div>
        <button
          onClick={() => setIsSuccess(false)}
          className="text-sm text-muted-foreground hover:text-primary transition-colors underline underline-offset-4"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  const inputStyles = "w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all text-sm md:text-base";
  const selectStyles = "w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all text-sm md:text-base appearance-none cursor-pointer";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={`space-y-5 text-left ${className || ''}`} noValidate>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label htmlFor="name" className="text-sm font-medium text-white/50 ml-1">Full Name *</label>
          <input
            id="name"
            {...register("name")}
            className={inputStyles}
            placeholder="Your name"
            autoComplete="name"
          />
          {errors.name && <p className="text-red-400 text-xs mt-1 ml-1" role="alert">{errors.name.message}</p>}
        </div>
        <div className="space-y-1.5">
          <label htmlFor="email" className="text-sm font-medium text-white/50 ml-1">Email Address *</label>
          <input
            id="email"
            type="email"
            {...register("email")}
            className={inputStyles}
            placeholder="you@example.com"
            autoComplete="email"
          />
          {errors.email && <p className="text-red-400 text-xs mt-1 ml-1" role="alert">{errors.email.message}</p>}
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="projectType" className="text-sm font-medium text-white/50 ml-1">Project Type *</label>
        <select
          id="projectType"
          {...register("projectType")}
          className={selectStyles}
          defaultValue=""
        >
          <option value="" disabled className="bg-background text-muted-foreground">Select project type</option>
          {projectTypes.map(type => (
            <option key={type} value={type} className="bg-background text-foreground">{type}</option>
          ))}
        </select>
        {errors.projectType && <p className="text-red-400 text-xs mt-1 ml-1" role="alert">{errors.projectType.message}</p>}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label htmlFor="budget" className="text-sm font-medium text-white/50 ml-1">Budget Range</label>
          <select
            id="budget"
            {...register("budget")}
            className={selectStyles}
            defaultValue=""
          >
            <option value="" className="bg-background text-muted-foreground">Select budget range</option>
            {budgetRanges.map(range => (
              <option key={range} value={range} className="bg-background text-foreground">{range}</option>
            ))}
          </select>
        </div>
        <div className="space-y-1.5">
          <label htmlFor="timeline" className="text-sm font-medium text-white/50 ml-1">Timeline</label>
          <select
            id="timeline"
            {...register("timeline")}
            className={selectStyles}
            defaultValue=""
          >
            <option value="" className="bg-background text-muted-foreground">Select timeline</option>
            {timelines.map(t => (
              <option key={t} value={t} className="bg-background text-foreground">{t}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="requirements" className="text-sm font-medium text-white/50 ml-1">Project Requirements *</label>
        <textarea
          id="requirements"
          {...register("requirements")}
          rows={4}
          className={`${inputStyles} rounded-3xl resize-none`}
          placeholder="Tell me about your project — what you need built, who it's for, and any specific requirements..."
        />
        {errors.requirements && <p className="text-red-400 text-xs mt-1 ml-1" role="alert">{errors.requirements.message}</p>}
      </div>

      <Button
        disabled={isSubmitting}
        type="submit"
        className="w-full h-14 md:h-16 rounded-full bg-primary hover:bg-primary/90 text-white font-bold transition-all shadow-[0_10px_40px_-10px_rgba(var(--primary),0.5)] active:scale-95 text-base"
      >
        {isSubmitting ? (
          <Loader2 className="animate-spin h-5 w-5" />
        ) : (
          <span className="flex items-center justify-center">
            Send Project Enquiry <Send className="ml-2 h-4 w-4" />
          </span>
        )}
      </Button>
    </form>
  );
}
