import vine from '@vinejs/vine'

export const storeValidator = vine.compile(
  vine.object({
    user_id: vine.string().exists({ table: 'users', column: 'id' }),
    name: vine.string().maxLength(150),
    description: vine.string(),
    status: vine.enum(['active', 'inactive']),
  })
)
