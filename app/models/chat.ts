import { DateTime } from 'luxon'
import { BaseModel, column, beforeCreate } from '@adonisjs/lucid/orm'
import { v4 as uuid } from 'uuid'

export default class Chat extends BaseModel {
  @column({ isPrimary: true })
  declare id: string

  @column({ isPrimary: true })
  declare sender_id: string

  @column({ isPrimary: true })
  declare receiver_id: string

  @column({ isPrimary: true })
  declare message: string

  @column({ isPrimary: true })
  declare is_read: boolean

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  @beforeCreate()
  public static assignUuid(chat: Chat) {
    chat.id = uuid()
  }
}
