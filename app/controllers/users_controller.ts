import KycSubmission from '#models/kyc_submission'
import User from '#models/user'
import { usersValidator } from '#validators/users'
import type { HttpContext } from '@adonisjs/core/http'
import Hash from '@adonisjs/core/services/hash'
import { DateTime } from 'luxon'

export default class UsersController {
  async index({ inertia, auth, session }: HttpContext) {
    const total = await User.query().count('* as total')
    const users = await User.query().orderBy('updated_at', 'desc')

    const startOfMonth = DateTime.now().startOf('month').toSQL()
    const endOfMonth = DateTime.now().endOf('month').toSQL()

    const totalUsersThisMonth = await User.query()
      .whereBetween('created_at', [startOfMonth, endOfMonth])
      .count('* as total')

    // hitung growth bulan ini vs bulan lalu
    // tahun & bulan saat ini
    const now = new Date()
    const thisYear = now.getFullYear()
    const thisMonth = now.getMonth() + 1
    const lastMonthDate = new Date(now.getFullYear(), now.getMonth() - 1, 1)
    const lastYear = lastMonthDate.getFullYear()
    const lastMonth = lastMonthDate.getMonth() + 1

    const countThis = await User.query()
      .whereRaw('YEAR(created_at) = ?', [thisYear])
      .whereRaw('MONTH(created_at) = ?', [thisMonth])
      .count('* as total')

    const countLast = await User.query()
      .whereRaw('YEAR(created_at) = ?', [lastYear])
      .whereRaw('MONTH(created_at) = ?', [lastMonth])
      .count('* as total')

    const lastVal = countLast[0].$extras.total || 0
    const thisVal = countThis[0].$extras.total || 0
    const growth = lastVal === 0 ? (thisVal > 0 ? 100 : 0) : ((thisVal - lastVal) / lastVal) * 100

    return inertia.render('Admin/Users', {
      users,
      session: session.flashMessages.all(),
      total: total[0].$extras.total,
      total_thisMonth: totalUsersThisMonth[0].$extras.total,
      growth: Math.round(growth * 100) / 100,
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
    return inertia.render('Admin/User/Create')
  }

  async store({ request, response, session, auth }: HttpContext) {
    try {
      const payload = await request.validateUsing(usersValidator)

      const user = await User.create({
        ...payload,
        password: payload.password
          ? await Hash.make(payload.password)
          : await Hash.make('Password1234'),
      })

      await KycSubmission.create({
        user_id: user.id,
        document_type: 'ktp',
        document_number: '',
        document_file: '',
        status: 'pending',
        reviewed_by: auth.user!.id,
      })

      session.flash({
        notification: {
          status: 'success',
          message: 'Berhasil Menambah User',
        },
      })
    } catch (error) {
      session.flash({
        notification: {
          status: 'error',
          message: 'Gagal Menambah User',
        },
      })
      console.log(error)
    }
    return response.redirect().back()
  }

  async edit({ params, inertia }: HttpContext) {
    const user = await User.findOrFail(params.id)
    return inertia.render('Admin/User/Edit', { user })
  }

  async update({ params, request, response, session }: HttpContext) {
    try {
      const payload = await request.validateUsing(usersValidator)
      const user = await User.findOrFail(params.id)

      user.merge({
        ...payload,
        password: payload.password ? await Hash.make(payload.password) : user.password,
      })

      await user.save()

      session.flash({
        notification: {
          status: 'success',
          message: 'Berhasil Mengupdate User',
        },
      })
    } catch (error) {
      session.flash({
        notification: {
          status: 'error',
          message: 'Gagal Mengupdate User',
        },
      })
      console.log(error)
    }
    return response.redirect().back()
  }

  async userStatus({ params, request, response, session }: HttpContext) {
    try {
      const user = await User.findOrFail(params.id)

      user.merge({
        userStatus: request.input('status'),
      })

      await user.save()

      session.flash({
        notification: {
          status: 'success',
          message: 'Berhasil Mengupdate Status User',
        },
      })
    } catch (error) {
      session.flash({
        notification: {
          status: 'error',
          message: 'Gagal Mengupdate Status User',
        },
      })
      console.log(error)
    }
    return response.redirect().back()
  }

  async destroy({ params, response, session }: HttpContext) {
    try {
      const user = await User.findOrFail(params.id)
      await user.delete()
      session.flash({
        notification: {
          status: 'success',
          message: 'Berhasil Menghapus User',
        },
      })
    } catch (error) {
      session.flash({
        notification: {
          status: 'error',
          message: 'Gagal Menghapus User',
        },
      })
      console.log(error)
    }
    return response.redirect().back()
  }
}
