import vine from '@vinejs/vine'

export const kycsValidator = vine.compile(
  vine.object({
    user_id: vine.string().exists({ table: 'users', column: 'id' }),
    document_type: vine.enum(['ktp', 'sim', 'passport']),
    document_number: vine.string(),
    document_file: vine.file(),
    status: vine.enum(['pending', 'approved', 'rejected']),
    reviewed_by: vine.string().exists({ table: 'users', column: 'id' }).nullable(),
  })
)
