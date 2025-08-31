import { DateTime } from 'luxon'
import { BaseModel, column, beforeCreate, belongsTo } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import { v4 as uuid } from 'uuid'
import User from './user.js'

export default class Order extends BaseModel {
  @column({ isPrimary: true })
  declare id: string

  @column({ isPrimary: true })
  declare user_id: string

  @column({ isPrimary: true })
  declare total_amount: string

  @column({ isPrimary: true })
  declare status: string

  @column({ isPrimary: true })
  declare payment_status: string

  @column({ isPrimary: true })
  declare payment_id: string

  @column({ isPrimary: true })
  declare tracking_number: string

  @column({ isPrimary: true })
  declare shipping_courier: string

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  @belongsTo(() => User, { foreignKey: 'user_id' })
  declare user: BelongsTo<typeof User>

  @beforeCreate()
  public static assignUuid(order: Order) {
    order.id = uuid()
  }
}
