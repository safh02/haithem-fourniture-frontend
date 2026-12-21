// Use an international number, with or without a leading +. Never show a dummy link.
const configured = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/[\s()-]/g, '') ?? '';
export const showroomNumber = /^\+?[1-9]\d{7,14}$/.test(configured) ? configured.replace(/^\+/, '') : '';

export function whatsappHref(message: string) {
  return showroomNumber ? 'https://wa.me/' + showroomNumber + '?text=' + encodeURIComponent(message) : null;
}
