const productRepository = require("../repositories/product-repository");
const ProductRepository = require("../repositories/product-repository");

class ProductController {
  async getAllProducts(req, res) {
    try {
      const products = await ProductRepository.findAll();
      res.status(200).json({
        success: true,
        data: products,
        message: "produtos listados",
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "erro ao buscar os produtos",
      });
    }
  }

  async getProductById(req, res) {
    try {
      const { id } = req.params;
      const product = await ProductRepository.findById(id);

      if (!product) {
        return res.status(404).json({
          success: false,
          message: "produto não encontrado!",
        });
      }
      res.status(200).json({
        success: true,
        data: product,
        message: "produtos listados",
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "erro ao buscar os produtos",
        error:error.message
      });
    }
  }

  async creatProduct(req, res) {
    try {
      const productData = req.body;
      const newProduct = await ProductRepository.create(productData);

      res.status(201).json({
        success: true,
        data: newProduct,
        message: "Produto criado com sucesso!",
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "erro ao criar o produto",
      });
    }
  }

  async updateProduct(req, res) {
    try {
      const { id } = req.params;
      const productData = req.body;
      const productUpdated = await ProductRepository.update(id, productData);

      if (!productUpdated) {
        return res.status(404).json({
          success: false,
          message: "Produto não encontrado",
        });
      }

      res.status(200).json({
        success: true,
        message: "Atualizado com sucesso!",
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "erro ao atualizar o produto",
      });
    }
  }

  async deleteProduct(req, res) {
    try {
      const { id } = req.params;
      const deletedProduct = await productRepository.delete(id);
      if (!deletedProduct) {
        return res.status(404).json({
          success: false,
          message: "Produto não encontrado!",
        });
      }
      res.status(200).json({ success: true });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "erro ao deletar o produto",
      });
    }
  }
}

module.exports = new ProductController();
