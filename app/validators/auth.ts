import vine from '@vinejs/vine'

/**
 * Register Validator
 */
export const registerValidator = vine.compile(
  vine.object({
    email: vine.string().email(),
    fullName: vine.string().minLength(3).maxLength(150),
    phoneNumber: vine.number(),
    password: vine.string().minLength(6).maxLength(32),
  })
)

/**
 * Login Validator
 */
export const loginValidator = vine.compile(
  vine.object({
    email: vine.string().email(),
    password: vine.string().minLength(6),
  })
)
