import { DateTime } from 'luxon'
import { BaseModel, column, beforeCreate, belongsTo } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import { v4 as uuid } from 'uuid'
import Store from './store.js'

export default class Product extends BaseModel {
  @column({ isPrimary: true })
  declare id: string

  @column({ isPrimary: true })
  declare store_id: string

  @column({ isPrimary: true })
  declare name: string

  @column({ isPrimary: true })
  declare description: string

  @column({ isPrimary: true })
  declare price: string

  @column({ isPrimary: true })
  declare stock: number

  @column({ isPrimary: true })
  declare image_url: string

  @column({ isPrimary: true })
  declare status: string

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  @belongsTo(() => Store, { foreignKey: 'store_id' })
  declare store: BelongsTo<typeof Store>

  @beforeCreate()
  public static assignUuid(product: Product) {
    product.id = uuid()
  }
}
