import Chat from '#models/chat'
import { chatValidator } from '#validators/chats'
import type { HttpContext } from '@adonisjs/core/http'

export default class ChatsController {
  async index({ inertia, auth }: HttpContext) {
    const chats = await Chat.all()
    return inertia.render('Admin/Chat', {
      chats,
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
    return inertia.render('Admin/Chat/Create')
  }

  async store({ request, response }: HttpContext) {
    const payload = await request.validateUsing(chatValidator)

    await Chat.create(payload)
    return response.redirect().toRoute('chats.index')
  }

  async edit({ params, inertia }: HttpContext) {
    const chat = await Chat.findOrFail(params.id)
    return inertia.render('Admin/Chat/Edit', { chat })
  }

  async update({ params, request, response }: HttpContext) {
    const payload = await request.validateUsing(chatValidator)
    const chat = await Chat.findOrFail(params.id)

    chat.merge(payload)
    await chat.save()
    return response.redirect().toRoute('chats.index')
  }

  async destroy({ params, response }: HttpContext) {
    const chat = await Chat.findOrFail(params.id)
    await chat.delete()
    return response.redirect().toRoute('chats.index')
  }
}
