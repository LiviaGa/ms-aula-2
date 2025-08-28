const express = require('express')
const router = express.Router()
const ProductController = require('../controllers/product-controller')
const productController = require('../controllers/product-controller')


router.get('/', ProductController.getAllProducts)
router.get('/:id',ProductController.getProductById)
router.post('/',ProductController.creatProduct)
router.put('/:id',ProductController.updateProduct)
router.delete('/:id',productController.deleteProduct)

module.exports = router