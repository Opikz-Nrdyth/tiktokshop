import vine from '@vinejs/vine'

export const usersValidator = vine.compile(
  vine.object({
    full_name: vine.string().maxLength(150),
    email: vine.string().email(),
    password: vine.string().optional(),
    phone_number: vine.string(),
    role: vine.enum(['admin', 'user']),
    kyc_status: vine.enum(['pending', 'approved', 'rejected']),
    user_status: vine.enum(['pending', 'approved', 'rejected']),
    kyc_document: vine.file().nullable(),
  })
)
