import vine from '@vinejs/vine'

export const chatValidator = vine.compile(
  vine.object({
    sender_id: vine.string().exists({ table: 'users', column: 'id' }),
    receiver_id: vine.string().exists({ table: 'users', column: 'id' }),
    message: vine.string(),
    is_read: vine.boolean(),
  })
)
