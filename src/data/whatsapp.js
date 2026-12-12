// Split so the number is never rendered as page text. It is still part of the wa.me link.
const to = ['91', '79950', '54834'].join('');

export function validate({ name, email, message }) {
  const errors = {};
  if (!name.trim()) errors.name = 'Please enter your name.';
  if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.email = 'That email address doesn’t look complete.';
  if (!message.trim()) errors.message = 'Please write a message.';
  return errors;
}

export function whatsappUrl({ name, email, message }) {
  const lines = ['Hello Sudarshan!', '', `My name is ${name.trim()}.`];
  if (email.trim()) lines.push('', `My email is ${email.trim()}.`);
  lines.push('', 'Message:', message.trim());
  return `https://wa.me/${to}?text=${encodeURIComponent(lines.join('\n'))}`;
}
