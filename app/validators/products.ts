import vine from '@vinejs/vine'

export const productValidator = vine.compile(
  vine.object({
    store_id: vine.string().exists({ table: 'stores', column: 'id' }),
    name: vine.string().maxLength(150),
    description: vine.string(),
    price: vine.number().positive(),
    stock: vine.number().positive(),
    image_url: vine.file(),
    status: vine.enum(['active', 'inactive']),
  })
)
