export const WA_NUMBER = "919030158713";
export const BRAND = "JSK Integrated Consulting";
export const BRAND_FULL = "JSK Integrated Consulting";

export function wa(message) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
}
