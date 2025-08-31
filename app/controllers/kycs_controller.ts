import KycSubmission from '#models/kyc_submission'
import { kycsValidator } from '#validators/kycs'
import { cuid } from '@adonisjs/core/helpers'
import type { HttpContext } from '@adonisjs/core/http'
import app from '@adonisjs/core/services/app'

export default class KycsController {
  async index({ inertia, auth, session }: HttpContext) {
    const kycs = await KycSubmission.query()
      .preload('user')
      .preload('reviewer')
      .orderBy('updated_at', 'desc')

    return inertia.render('Admin/Kyc', {
      session: session.flashMessages.all(),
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
      kycs,
    })
  }

  async create({ inertia }: HttpContext) {
    return inertia.render('Admin/Kyc/Create')
  }

  async store({ request, response }: HttpContext) {
    const payload = await request.validateUsing(kycsValidator)

    await KycSubmission.create({
      document_file: '',
      document_number: payload.document_number,
      document_type: payload.document_type,
      reviewed_by: payload.reviewed_by,
      status: payload.status,
      user_id: payload.user_id,
    })
    return response.redirect().toRoute('kycs.index')
  }

  async edit({ params, inertia }: HttpContext) {
    const kycs = await KycSubmission.findOrFail(params.id)
    return inertia.render('Admin/Kyc/Edit', { kycs })
  }

  async update({ params, request, response, session }: HttpContext) {
    const kycs = await KycSubmission.query().where('id', params.id).first()
    try {
      const documentFile = request.file('document_file')

      let documentFileUrl = kycs?.document_file

      if (documentFile) {
        const fileName = `${cuid()}.${documentFile.extname}`
        await documentFile.move(app.makePath('public/uploads/kyc'), {
          name: fileName,
          overwrite: true,
        })

        // hasil URL yang bisa diakses publik
        documentFileUrl = `/uploads/kyc/${fileName}`
      }

      console.log(request.all())

      const payload = await request.validateUsing(kycsValidator)
      kycs?.merge({
        document_file: documentFileUrl,
        document_number: payload.document_number,
        document_type: payload.document_type,
        reviewed_by: payload.reviewed_by,
        status: payload.status,
        user_id: payload.user_id,
      })

      await kycs?.save()

      session.flash({
        notification: {
          status: 'success',
          message: 'Berhasil Mengupdate Kyc User',
        },
      })
    } catch (error) {
      session.flash({
        notification: {
          status: 'error',
          message: 'Gagal Mengupdate Kyc User',
        },
      })
      console.log(error)
    }
    return response.redirect().back()
  }

  async destroy({ params, response }: HttpContext) {
    const kycs = await KycSubmission.findOrFail(params.id)
    await kycs.delete()
    return response.redirect().toRoute('kycs.index')
  }
}
