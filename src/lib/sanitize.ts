/**
 * تنضيف أي مدخلات جاية من برّه (الرابط، التخزين المحلي، data-*)
 * قبل ما تتحط في رسالة واتساب أو رابط سكريبت.
 */

/**
 * مصدر الزيارة (?src=): كلمة واحدة لكل جزء (زي facebook أو ad-1)، والأجزاء مفصولة بـ " / ".
 * ممنوع المسافات جوه الجزء (عشان محدش يكتب جملة)، وممنوع 6 أرقام ورا بعض (عشان محدش يحط رقم تليفون)،
 * والحد الأقصى 40 حرف للكل.
 */
export function safeSource(raw: string | null | undefined): string {
  if (!raw) return "";
  const v = raw.normalize("NFKC").trim();
  if (v.length > 40) return "";
  const parts = v.split(" / ");
  if (parts.length > 2) return "";
  const ok = parts.every((p) => /^[\p{L}\p{N}_.-]{1,24}$/u.test(p) && !/\p{N}{6}/u.test(p));
  return ok ? v : "";
}

/** أكواد التتبع (AW-123 / 1234567): حروف إنجليزي وأرقام وشرطة بس. */
export function safeId(raw: string | null | undefined): string {
  if (!raw) return "";
  return /^[A-Za-z0-9-]{3,40}$/.test(raw) ? raw : "";
}

/** نص حر من نموذج التواصل: بنشيل حروف التحكم ونقص الطول. */
export function safeText(raw: string | null | undefined, max = 600): string {
  if (!raw) return "";
  return raw.normalize("NFKC").replace(/[\u0000-\u0008\u000B-\u001F\u007F‪-‮⁦-⁩]/g, "").trim().slice(0, max);
}
