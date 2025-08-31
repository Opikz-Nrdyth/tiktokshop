import type { HttpContext } from '@adonisjs/core/http'
import Product from '#models/product'
import { productValidator } from '#validators/products'
import { cuid } from '@adonisjs/core/helpers'
import drive from '@adonisjs/drive/services/main'

export default class ProductsController {
  async index({ inertia, auth }: HttpContext) {
    const products = await Product.all()
    return inertia.render('Admin/Products', {
      products,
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
    return inertia.render('Admin/Products/Create')
  }

  async store({ request, response }: HttpContext) {
    const payload = await request.validateUsing(productValidator)

    const image = request.file('image_url', {
      size: '2mb',
      extnames: ['jpg', 'jpeg', 'png'],
    })

    if (!image || !image.isValid) {
      return response.badRequest({ message: 'Gambar tidak valid' })
    }

    const key = `products/${cuid()}.${image.extname}`
    await image.moveToDisk(key)

    await Product.create({
      ...payload,
      image_url: `/uploads/${key}`,
      price: payload.price.toString(), // tetap string jika memang tipe DB string
    })
    return response.redirect().toRoute('products.index')
  }

  async edit({ params, inertia }: HttpContext) {
    const product = await Product.findOrFail(params.id)
    return inertia.render('Admin/Products/Edit', { product })
  }

  async update({ params, request, response }: HttpContext) {
    const payload = await request.validateUsing(productValidator)
    const product = await Product.findOrFail(params.id)

    const newImage = request.file('image_url', {
      size: '2mb',
      extnames: ['jpg', 'jpeg', 'png'],
    })

    if (newImage && newImage.isValid) {
      if (product.image_url) {
        const oldPath = product.image_url.replace('/uploads/', '')
        await drive.use().delete(oldPath)
      }

      const key = `products/${cuid()}.${newImage.extname}`
      await newImage.moveToDisk(key)
      product.image_url = `/uploads/${key}`
    }

    product.merge({
      description: payload.description,
      name: payload.name,
      price: payload.price.toString(),
      status: payload.status,
      stock: payload.stock,
      store_id: payload.store_id,
    })

    await product.save()
    return response.redirect().toRoute('products.index')
  }

  async destroy({ params, response }: HttpContext) {
    const product = await Product.findOrFail(params.id)
    if (product.image_url) {
      const filePath = product.image_url.replace('/uploads/', '')
      await drive.use().delete(filePath)
    }
    await product.delete()
    return response.redirect().toRoute('products.index')
  }
}
