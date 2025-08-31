import { DateTime } from 'luxon'
import { BaseModel, column, beforeCreate, belongsTo } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import { v4 as uuid } from 'uuid'
import User from './user.js'

export default class KycSubmission extends BaseModel {
  @column({ isPrimary: true })
  declare id: string

  @column({ isPrimary: true })
  declare user_id: string

  @column({ isPrimary: true })
  declare document_type: string

  @column({ isPrimary: true })
  declare document_number: string

  @column({ isPrimary: true })
  declare document_file: string

  @column({ isPrimary: true })
  declare status: string

  @column({ isPrimary: true })
  declare reviewed_by: string | null

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  @belongsTo(() => User, { foreignKey: 'user_id' })
  declare user: BelongsTo<typeof User>

  @belongsTo(() => User, { foreignKey: 'reviewed_by' })
  declare reviewer: BelongsTo<typeof User>

  @beforeCreate()
  public static assignUuid(kyc: KycSubmission) {
    kyc.id = uuid()
  }
}
