import Order from '#models/order'
import { orderValidator } from '#validators/orders'
import type { HttpContext } from '@adonisjs/core/http'

export default class OrdersController {
  async index({ inertia, auth }: HttpContext) {
    const orders = await Order.all()
    return inertia.render('Admin/Orders', {
      orders,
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
    })
  }

  async create({ inertia }: HttpContext) {
    return inertia.render('Admin/Orders/Create')
  }

  async store({ request, response, auth }: HttpContext) {
    const payload = await request.validateUsing(orderValidator)

    await Order.create({
      ...payload,
      user_id: auth.user!.id, // auto-assign user login
    })
    return response.redirect().toRoute('orders.index')
  }

  async edit({ params, inertia }: HttpContext) {
    const order = await Order.findOrFail(params.id)
    return inertia.render('Admin/Order/Edit', { order })
  }

  async update({ params, request, response }: HttpContext) {
    const payload = await request.validateUsing(orderValidator)
    const order = await Order.findOrFail(params.id)

    order.merge(payload)
    await order.save()
    return response.redirect().toRoute('orders.index')
  }

  async destroy({ params, response }: HttpContext) {
    const order = await Order.findOrFail(params.id)
    await order.delete()
    return response.redirect().toRoute('orders.index')
  }
}
