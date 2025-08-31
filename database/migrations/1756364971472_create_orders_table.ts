import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'orders'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.string('id').primary()
      table.string('user_id').references('id').inTable('users').onDelete('CASCADE')
      table.decimal('total_amount', 12, 2).notNullable()
      table
        .enum('status', ['pending', 'paid', 'shipped', 'delivered', 'cancelled'])
        .defaultTo('pending')
      table.enum('payment_status', ['pending', 'success', 'failed']).defaultTo('pending')
      table.string('payment_id').nullable()
      table.string('tracking_number').nullable()
      table.string('shipping_courier').nullable()

      table.timestamp('created_at')
      table.timestamp('updated_at')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
