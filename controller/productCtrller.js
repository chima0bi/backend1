import { Product } from "../model/product.js";

//create product
export const createProduct = async (req, res) => {
  try {
    const { name, price, description, image, category } = req.body;
    const newProduct = await Product.create({
      name,
      price,
      description,
      image,
      category,
    });
    res.status(201).json({
      success: true,
      message: "Product created successfully",
      product: newProduct,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Server Error",
      error,
    });
  }
};

//getAllProducts
export const getAllProducts = async (req, res) => {
  try {
    let Products = await Product.find();
    res.status(200).json({
      success: true,
      Products,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error",
      error,
    });
  }
};

//get product by id

export const getProductById = async (req, res) => {
  try {
    const productId = req.params.id; //use req.params.name if you want findById to search using name
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({
        success: true,
        message: "Product not found, check product ID or name",
      });
    }
    res.status(200).json({ product });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//update product
export const updateProduct = async (req, res) => {
    let productId = req.params.id
    const { name, price, description, image, category } = req.body
    try {
        let product = await Product.findById(productId)
        if (!product) { return res.status(404).json({ message: "Product not found" }) }
        //update only provided fields
        product.name = name || product.name
        product.price = price || product.price
        product.description = description || product.description
        product.image = image || product.image
        product.category = category || product.category
        
        await product.save()
        res.status(200).json({
            message: "Product updated successfully",
            product: {
                id: product._id,
                name: product.name,
                description: product.description,
                image: product.image,
                price: product.price,
                category:product.category
            }
        })
    } catch(error) {
        res.status(500).json({message:error.message})
    }
}

//Delete product
export const deleteProduct = async (req, res) => {
  const productId = req.params.id;
  try {
    const existingProduct = await Product.findById(productId);
    if (!existingProduct) {
      return res.status(404).json({ message: "Product does not exist" });
    }
    await Product.deleteOne()
    res.status(200).json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
