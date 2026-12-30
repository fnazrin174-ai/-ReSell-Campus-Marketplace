import { z } from 'zod';

export const CATEGORY_VALUES = [
  'textbooks',
  'electronics',
  'furniture',
  'bikes',
  'apparel',
  'supplies',
  'sports',
  'kitchen',
];

export const CONDITION_VALUES = ['like-new', 'good', 'fair', 'well-used'];
export const STATUS_VALUES = ['available', 'reserved', 'sold'];

const safeUrlSchema = z
  .string()
  .trim()
  .url('Each image must be a valid URL.')
  .refine(
    (url) => url.startsWith('https://') || url.startsWith('http://'),
    'Image URLs must use http or https.'
  );

export const signupSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters.').max(80),
  email: z.string().trim().email('Enter a valid email address.').toLowerCase(),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters.')
    .max(128),
  campusYear: z.string().trim().min(1, 'Select your year on campus.').max(40),
  department: z.string().trim().min(1, 'Enter your major or department.').max(80),
  dorm: z.string().trim().max(80).optional().default(''),
  phone: z.string().trim().max(30).optional().default(''),
});

export const loginSchema = z.object({
  email: z.string().trim().email('Enter a valid email address.').toLowerCase(),
  password: z.string().min(1, 'Password is required.'),
});

export const refreshSchema = z.object({
  refreshToken: z.string().min(1, 'Refresh token is required.'),
});

export const forgotPasswordSchema = z.object({
  email: z.string().trim().email('Enter a valid email address.').toLowerCase(),
  redirectTo: z.string().url().optional(),
});

export const resetPasswordSchema = z.object({
  password: z.string().min(8, 'New password must be at least 8 characters.').max(128),
});

export const updateProfileSchema = z
  .object({
    name: z.string().trim().min(2).max(80).optional(),
    campusYear: z.string().trim().min(1).max(40).optional(),
    department: z.string().trim().min(1).max(80).optional(),
    dorm: z.string().trim().max(80).optional(),
    phone: z.string().trim().max(30).optional(),
    bio: z.string().trim().max(320).optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'Provide at least one profile field to update.',
  });

export const createProductSchema = z
  .object({
    title: z.string().trim().min(4, 'Title must be at least 4 characters.').max(90),
    description: z
      .string()
      .trim()
      .min(15, 'Description must be at least 15 characters.')
      .max(1500),
    price: z.coerce
      .number()
      .positive('Price must be greater than 0.')
      .max(20000, 'Price cannot exceed 20,000.'),
    originalPrice: z
      .union([z.literal(''), z.null(), z.coerce.number().min(0).max(50000)])
      .optional()
      .transform((v) => (v === '' || v === undefined ? null : v)),
    category: z.enum(CATEGORY_VALUES),
    condition: z.enum(CONDITION_VALUES),
    location: z.string().trim().min(2, 'Pick a campus meetup location.').max(120),
    images: z
      .array(safeUrlSchema)
      .min(1, 'At least one product image is required.')
      .max(5, 'Maximum of 5 images allowed.'),
    negotiable: z.boolean().optional().default(true),
  })
  .refine(
    (data) =>
      data.originalPrice === null ||
      data.originalPrice === 0 ||
      data.originalPrice >= data.price,
    {
      path: ['originalPrice'],
      message: 'Original price must be greater than or equal to asking price.',
    }
  );

export const updateProductSchema = z
  .object({
    title: z.string().trim().min(4).max(90).optional(),
    description: z.string().trim().min(15).max(1500).optional(),
    price: z.coerce.number().positive().max(20000).optional(),
    originalPrice: z
      .union([z.literal(''), z.null(), z.coerce.number().min(0).max(50000)])
      .optional()
      .transform((v) => (v === '' ? null : v)),
    category: z.enum(CATEGORY_VALUES).optional(),
    condition: z.enum(CONDITION_VALUES).optional(),
    status: z.enum(STATUS_VALUES).optional(),
    location: z.string().trim().min(2).max(120).optional(),
    images: z.array(safeUrlSchema).min(1).max(5).optional(),
    negotiable: z.boolean().optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'Provide at least one field to update.',
  });

export const updateStatusSchema = z.object({
  status: z.enum(STATUS_VALUES),
});

export const productQuerySchema = z.object({
  q: z.string().trim().max(120).optional(),
  category: z.enum(CATEGORY_VALUES).optional(),
  minPrice: z.coerce.number().min(0).optional(),
  maxPrice: z.coerce.number().min(0).optional(),
  condition: z.string().trim().optional(),
  status: z.enum(STATUS_VALUES).optional(),
  hideSold: z
    .enum(['true', 'false'])
    .optional()
    .transform((v) => v === 'true'),
  featured: z
    .enum(['true', 'false'])
    .optional()
    .transform((v) => (v === undefined ? undefined : v === 'true')),
  sellerId: z.string().uuid().optional(),
  sort: z
    .enum(['newest', 'price-asc', 'price-desc', 'popular'])
    .optional()
    .default('newest'),
  page: z.coerce.number().int().min(1).optional().default(1),
  limit: z.coerce.number().int().min(1).max(60).optional().default(24),
});

export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Enter your name.').max(100),
  email: z.string().trim().email('Enter a valid email address.').toLowerCase(),
  subject: z.string().trim().min(2, 'Enter a subject.').max(160),
  message: z.string().trim().min(10, 'Write at least 10 characters.').max(2000),
});

export const uuidParamSchema = z.string().uuid('Invalid identifier format.');
