/** Choices on the real estate class form. Shared by the form, the server action and the admin panel. */
export const EXPERIENCE = ["Complete beginner", "Some knowledge", "I already work in real estate"] as const;
export const FORMATS = ["Weekday class", "Weekend class", "Online class", "Any is fine"] as const;
export const HEARD_FROM = ["Facebook", "Instagram", "WhatsApp", "TikTok", "A friend or family member", "MBS staff", "Other"] as const;

export type RegisterState = { ok?: boolean; error?: string; fields?: Record<string, string> };
