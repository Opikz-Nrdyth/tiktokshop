import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'users'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.string('id').primary()
      table.string('full_name').nullable()
      table.string('email', 254).notNullable().unique()
      table.string('password').notNullable()
      table.string('phone_number').notNullable()
      table.enum('role', ['admin', 'user']).defaultTo('user')
      table.enum('kyc_status', ['pending', 'approved', 'rejected']).defaultTo('pending')
      table.enum('user_status', ['pending', 'approved', 'rejected']).defaultTo('pending')
      table.string('kyc_document')

      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
