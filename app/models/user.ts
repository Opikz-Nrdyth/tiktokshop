import { DateTime } from 'luxon'
import hash from '@adonisjs/core/services/hash'
import { compose } from '@adonisjs/core/helpers'
import { BaseModel, column, beforeCreate, afterCreate } from '@adonisjs/lucid/orm'
import { withAuthFinder } from '@adonisjs/auth/mixins/lucid'
import { v4 as uuid } from 'uuid'

const AuthFinder = withAuthFinder(() => hash.use('scrypt'), {
  uids: ['email'],
  passwordColumnName: 'password',
})

export default class User extends compose(BaseModel, AuthFinder) {
  @column({ isPrimary: true })
  declare id: string

  @column()
  declare fullName: string | null

  @column()
  declare email: string

  @column({ serializeAs: null })
  declare password: string

  @column()
  declare phoneNumber: string

  @column()
  declare role: 'admin' | 'user'

  @column()
  declare kycStatus: 'pending' | 'approved' | 'rejected'

  @column()
  declare userStatus: 'pending' | 'approved' | 'rejected'

  @column()
  declare kycDocument: string

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime | null

  @beforeCreate()
  public static assignUuid(user: User) {
    user.id = uuid()
  }

  /* set role admin jika ini user pertama */
  @afterCreate()
  public static async makeFirstUserAdmin(user: User) {
    const totalUsers = await this.query().count('* as total')
    // total[0].$extras.total adalah string di beberapa driver
    if (Number(totalUsers[0].$extras.total) === 1) {
      user.role = 'admin'
      await user.save()
    }
  }
}
