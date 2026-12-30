import { getPublicClient } from '../config/supabase.js';
import { AppError, asyncHandler } from '../utils/errors.js';
import { contactSchema } from '../utils/validators.js';

export const submitContactMessage = asyncHandler(async (req, res) => {
  const input = contactSchema.parse(req.body);
  const client = req.supabase || getPublicClient();

  const { error } = await client.from('contact_messages').insert({
    user_id: req.user?.id || null,
    name: input.name,
    email: input.email,
    subject: input.subject,
    message: input.message,
  });

  if (error) {
    throw new AppError(error.message, 400, 'CONTACT_SUBMIT_FAILED');
  }

  res.status(201).json({
    ok: true,
    message: 'Your message has been received. Our campus support team will reply soon.',
  });
});
