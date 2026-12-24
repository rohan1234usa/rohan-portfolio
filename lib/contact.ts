// The contact form's rules, shared by the form and /api/contact so the two can't drift apart.
export const NAME_MAX = 200;
export const EMAIL_MAX = 254; // the longest address SMTP can deliver to
export const MESSAGE_MAX = 5000;

// Never part of an address here: spaces, control characters, and the punctuation that separates one address
// from the next, so the field can't name two recipients.
const BARRED = String.raw`\s\p{Cc}@<>()[\]\\,;:"`;

// Each part of the domain also excludes the "." that ends it, so a long hostile value fails in linear time.
const EMAIL_RE = new RegExp(`^[^${BARRED}]+@[^${BARRED}.]+(?:\\.[^${BARRED}.]+)+$`, "u");

export function isEmail(value: string) {
    return value.length <= EMAIL_MAX && EMAIL_RE.test(value);
}
