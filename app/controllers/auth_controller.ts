import type { HttpContext } from '@adonisjs/core/http'
import User from '#models/user'
import Hash from '@adonisjs/core/services/hash'
import { registerValidator, loginValidator } from '#validators/auth'

export default class AuthController {
  /**
   * Render halaman login
   */
  async index({ inertia, session }: HttpContext) {
    return inertia.render('Auth/Login', {
      session: session.flashMessages.all(),
    })
  }

  /**
   * Proses login user
   */
  async login({ request, auth, response, session }: HttpContext) {
    const payload = await request.validateUsing(loginValidator)

    // cari user by email
    const user = await User.findBy('email', payload.email)
    if (!user) {
      session.flash({
        notification: {
          status: 'error',
          message: 'Email tidak ditemukan',
        },
      })
      return response.redirect().back()
    }

    // verifikasi password
    const isValid = await Hash.verify(user.password, payload.password)
    if (!isValid) {
      session.flash({
        notification: {
          status: 'error',
          message: 'Email / Password Salah',
        },
      })
      return response.redirect().back()
    }

    if (user.userStatus == 'pending') {
      session.flash({
        notification: {
          status: 'warning',
          message: 'User belum di setujui',
        },
      })
      return response.redirect().back()
    }

    if (user.userStatus == 'rejected') {
      session.flash({
        notification: {
          status: 'error',
          message: 'Akun anda di blokir! Harap hubungi cs',
        },
      })
      return response.redirect().back()
    }

    // login user
    await auth.use('web').login(user)
    session.flash({
      notification: {
        status: 'success',
        message: 'Berhasil Login',
      },
    })
    console.log({
      notification: {
        status: 'success',
        message: 'Berhasil Login',
      },
    })

    return response.redirect('/')
  }

  /**
   * Proses register
   */

  async showRegister({ inertia }: HttpContext) {
    return inertia.render('Auth/Register')
  }

  async register({ request, response }: HttpContext) {
    const payload = await request.validateUsing(registerValidator)

    await User.create({
      fullName: payload.fullName,
      phoneNumber: payload.phoneNumber.toString(),
      email: payload.email,
      password: payload.password,
    })

    return response.redirect('/login')
  }

  /**
   * Logout
   */
  async logout({ auth, response }: HttpContext) {
    await auth.use('web').logout()
    return response.redirect('/')
  }
}
