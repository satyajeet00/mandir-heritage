/** False while the phone number is still the all-zero dummy value, so it is never shown or linked. */
export const isRealPhone = (phone: string) => /[1-9]/.test(phone.replace(/^\+91/, ""));
