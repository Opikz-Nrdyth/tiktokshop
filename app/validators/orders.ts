import vine from '@vinejs/vine'

export const orderValidator = vine.compile(
  vine.object({
    user_id: vine.string().exists({ table: 'users', column: 'id' }),
    total_amount: vine.string(),
    status: vine.enum(['pending', 'paid', 'shipped', 'delivered', 'cancelled']),
    payment_status: vine.enum(['pending', 'success', 'failed']),
    payment_id: vine.string(),
    tracking_number: vine.string(),
    shipping_courier: vine.string(),
  })
)
