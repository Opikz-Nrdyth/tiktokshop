import type { HttpContext } from '@adonisjs/core/http'
import Store from '#models/store'
import { storeValidator } from '#validators/store'

export default class StoresController {
  async index({ inertia, auth }: HttpContext) {
    const stores = await Store.all()
    return inertia.render('Admin/Stores', {
      stores,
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
    return inertia.render('Admin/Store/Create')
  }

  async store({ request, response }: HttpContext) {
    const payload = await request.validateUsing(storeValidator)

    await Store.create(payload)
    return response.redirect().toRoute('stores.index')
  }

  async edit({ params, inertia }: HttpContext) {
    const store = await Store.findOrFail(params.id)
    return inertia.render('Admin/Store/Edit', { store })
  }

  async update({ params, request, response }: HttpContext) {
    const payload = await request.validateUsing(storeValidator)
    const store = await Store.findOrFail(params.id)

    store.merge(payload)
    await store.save()
    return response.redirect().toRoute('stores.index')
  }

  async destroy({ params, response }: HttpContext) {
    const store = await Store.findOrFail(params.id)
    await store.delete()
    return response.redirect().toRoute('stores.index')
  }
}
