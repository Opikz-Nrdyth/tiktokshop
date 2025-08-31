import Chat from '#models/chat'
import KycSubmission from '#models/kyc_submission'
import Order from '#models/order'
import Product from '#models/product'
import Store from '#models/store'
import User from '#models/user'
import type { HttpContext } from '@adonisjs/core/http'
import db from '@adonisjs/lucid/services/db'

export default class DashboardController {
  async index({ inertia, auth }: HttpContext) {
    const users = await User.query().count('* as total')
    const products = await Product.query().count('* as total')
    const stores = await Store.query().count('* as total')
    const orders = await Order.query().count('* as total')
    const kyc = await KycSubmission.query().count('* as total')
    const chats = await Chat.query().count('* as total')

    const usersByRole = await User.query().select('role').count('* as count').groupBy('role')

    const productsByStore = await Product.query()
      .select('products.store_id', 'stores.name as store_name')
      .count('* as count')
      .leftJoin('stores', 'stores.id', 'products.store_id')
      .groupBy('products.store_id', 'stores.name')

    const ordersDaily = await db
      .from('orders')
      .select(db.raw('DATE(updated_at) as date'), db.raw('count(*) as count'))
      .whereRaw('updated_at >= DATE_SUB(NOW(), INTERVAL 7 DAY)')
      .groupByRaw('DATE(updated_at)')
      .orderBy('date', 'asc')

    const activities = [
      ...(await User.query().orderBy('updated_at', 'desc').limit(5)),
      ...(await Product.query().orderBy('updated_at', 'desc').limit(5)),
      ...(await Store.query().orderBy('updated_at', 'desc').limit(5)),
      ...(await Order.query().orderBy('updated_at', 'desc').limit(5)),
      ...(await KycSubmission.query().orderBy('updated_at', 'desc').limit(5)),
      ...(await Chat.query().orderBy('updated_at', 'desc').limit(5)),
    ]
      .slice(0, 10)
      .map((r) => ({
        id: r.id,
        entity: r.constructor.name,
        action: r.createdAt?.toString() == r.updatedAt?.toString() ? 'created' : 'updated',
        updated_at: r.updatedAt?.toString(),
      }))

    return inertia.render('Admin/Dashboard', {
      auth: {
        user: auth.user
          ? {
              id: auth.user.id,
              fullName: auth.user.fullName,
              email: auth.user.email,
              role: auth.user.role,
            }
          : null,
      },
      stats: {
        users: users[0].$extras.total,
        products: products[0].$extras.total,
        stores: stores[0].$extras.total,
        orders: orders[0].$extras.total,
        kyc: kyc[0].$extras.total,
        chats: chats[0].$extras.total,
        usersByRole,
        productsByStore,
        ordersDaily,
      },
      activities,
    })
  }
}
