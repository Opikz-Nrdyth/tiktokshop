import { DateTime } from 'luxon'
import { BaseModel, column, beforeCreate, belongsTo } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import { v4 as uuid } from 'uuid'
import User from './user.js'

export default class Store extends BaseModel {
  @column({ isPrimary: true })
  declare id: string

  @column({ isPrimary: true })
  declare user_id: string

  @column({ isPrimary: true })
  declare name: string

  @column({ isPrimary: true })
  declare description: string

  @column({ isPrimary: true })
  declare status: string

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  @belongsTo(() => User, { foreignKey: 'user_id' })
  declare user: BelongsTo<typeof User>

  @beforeCreate()
  public static assignUuid(store: Store) {
    store.id = uuid()
  }
}
