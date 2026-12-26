import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email address."),
  password: z.string().min(8, "Password must be at least 8 characters."),
});

export const registerSchema = loginSchema.extend({
  name: z.string().trim().min(2, "Name must be at least 2 characters.").max(80),
});

export const photoItemSchema = z.object({
  slotId: z.string().min(1).max(64),
  url: z.string().min(1).max(2048),
  publicId: z.string().max(255).optional(),
  caption: z.string().max(160).optional(),
  dateLabel: z.string().max(40).optional(),
  cropX: z.number().min(0).max(100).optional(),
  cropY: z.number().min(0).max(100).optional(),
  isSample: z.boolean().optional(),
});

export const wishPersonalizationSchema = z.object({
  templateSlug: z.string().min(1).max(100),
  templateVersion: z.number().int().positive().default(1),
  title: z.string().trim().min(1).max(120),
  recipientName: z.string().trim().min(1, "Recipient name is required.").max(60),
  senderName: z.string().trim().min(1, "Sender name is required.").max(60),
  headline: z.string().trim().min(1).max(100),
  message: z.string().trim().min(1, "Write a personal message.").max(1200),
  finalReveal: z.string().trim().min(1).max(300),
  specialDate: z.string().trim().max(40).optional(),
  ageOrYear: z.string().trim().max(20).optional(),
  accentColor: z
    .string()
    .regex(/^#[0-9a-fA-F]{6}$/, "Use a valid 6-digit hex color.")
    .optional(),
  musicTrackId: z.string().trim().min(1).max(64).default("starlight-music-box"),
  reasons: z.array(z.string().trim().max(180)).max(15).optional(),
  photos: z.array(photoItemSchema).max(15).default([]),
});

export const saveDraftSchema = z.object({
  wishId: z.string().optional(),
  templateSlug: z.string().min(1).max(100),
  title: z.string().trim().min(1).max(120),
  personalization: wishPersonalizationSchema,
});

export const checkoutSchema = z.object({
  wishId: z.string().min(1),
  billingCountry: z.string().trim().length(2),
  couponCode: z.string().trim().max(32).optional(),
  provider: z.enum(["RAZORPAY", "STRIPE"]).optional(),
});

export const publishWishSchema = z.object({
  wishId: z.string().min(1),
  password: z.string().min(4).max(64).optional().or(z.literal("")),
  scheduledRevealAt: z.string().datetime().optional().or(z.literal("")),
  allowSocialPreview: z.boolean().optional(),
});

export const newsletterSchema = z.object({
  email: z.string().trim().email("Enter a valid email address."),
  consent: z.literal(true, { message: "Please confirm you want to receive updates." }),
});

export const supportRequestSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email(),
  subject: z.string().trim().min(3).max(120),
  message: z.string().trim().min(10).max(2000),
});

export const contentReportSchema = z.object({
  publicId: z.string().trim().min(1).max(64),
  reason: z.string().trim().min(3).max(120),
  details: z.string().trim().max(1000).optional(),
});

export const adminCouponSchema = z.object({
  code: z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^[A-Z0-9_-]{3,24}$/, "Code must be 3-24 uppercase alphanumeric characters."),
  discountType: z.enum(["PERCENT", "FIXED_MINOR"]),
  discountValue: z.number().int().positive(),
  currency: z.enum(["INR", "USD"]).nullable().optional(),
  maxRedemptions: z.number().int().positive().nullable().optional(),
  active: z.boolean().default(true),
});

export const adminSettingsSchema = z.object({
  hostingDurationDays: z.number().int().min(30).max(1825),
  editLimitPerWish: z.number().int().min(1).max(100),
  taxRateInPercent: z.number().min(0).max(50),
  taxRateIntlPercent: z.number().min(0).max(50),
});

export type WishPersonalizationInput = z.infer<typeof wishPersonalizationSchema>;
export type PhotoItemInput = z.infer<typeof photoItemSchema>;
