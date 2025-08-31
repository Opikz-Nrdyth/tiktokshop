/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import router from '@adonisjs/core/services/router'
import { middleware } from './kernel.js'

// Controllers
import AuthController from '#controllers/auth_controller'
import UsersController from '#controllers/users_controller'
import ProductsController from '#controllers/products_controller'
import StoresController from '#controllers/stores_controller'
import OrdersController from '#controllers/orders_controller'
import KycsController from '#controllers/kycs_controller'
import ChatsController from '#controllers/chats_controller'
import DashboardController from '#controllers/dashboard_controller'

router.on('/').renderInertia('Home')
router.on('/products').renderInertia('Products')

// Auth
router.get('/login', [AuthController, 'index']).as('login')
router.post('/login', [AuthController, 'login'])

router.get('/register', [AuthController, 'showRegister']).as('register')
router.post('/register', [AuthController, 'register'])

router.post('/logout', [AuthController, 'logout']).use([middleware.auth()])

router
  .group(() => {
    // DASHBOARD ADMIN
    router.get('/admin', [DashboardController, 'index'])

    // CRUD Users
    router.resource('/admin/users', UsersController)
    router.post('admin/user/status/:id', [UsersController, 'userStatus'])

    // CRUD Products
    router.resource('/admin/products', ProductsController)

    // CRUD Stores
    router.resource('/admin/stores', StoresController)

    // CRUD Orders
    router.resource('/admin/orders', OrdersController)

    // CRUD KYC
    router.resource('/admin/kyc', KycsController).only(['index', 'edit', 'update'])

    // CRUD Chat
    router.resource('/admin/chats', ChatsController)

    // USER AREA
    router.on('/account').renderInertia('Account')
    router.resource('/orders', OrdersController)
    router.resource('/store', StoresController)
    router.resource('/chat', ChatsController)
    router.resource('/kyc', KycsController)
  })
  .use([middleware.auth(), middleware.admin()])
