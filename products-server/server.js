const express = require('express');
const productItems = require('./src/product-model/productModel'); 
const cors = require('cors');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
const multer = require("multer");

const upload = multer({
  storage: multer.memoryStorage(),   // allows buffer access
});


const serverApp = new express();
serverApp.use(cors());
serverApp.use(bodyParser.json());

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/ProductsStorage', {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log("Connected to MongoDB"))
.catch(err => console.error("MongoDB connection error:", err));

serverApp.get('/products', (req, res) => {
       res.header('Access-Control-Allow-Origin', "*")
       res.header("Access-Control-Allow-Methods: GET,POST,PATCH,PUT,DELETE")
       productItems.find().then(
        (products)=> {
            console.log( products)
           res.send(products);
        }
       )
});

serverApp.post('/insert', (req, res) => {
    console.log(req.body)
       res.header('Access-Control-Allow-Origin', "*")
       res.header("Access-Control-Allow-Methods: GET,POST,PATCH,PUT,DELETE")
       res.header('Access-Control-Allow-Headers', 'Content-Type');
       var newItem = {
        productId: req.body.newProduct.productId,
        productName: req.body.newProduct.productName,
        productCode: req.body.newProduct.productCode,
        productPrice: req.body.newProduct.productPrice,
        itemsAvailable: req.body.newProduct.itemsAvailable,
        productImageUrl: req.body.newProduct.productImageUrl,
       }
       var newProduct = new productItems(newItem);
       
       newProduct.save().then(
        (response)=> {
            console.log( response)
           res.send(response);
        }
       )
});


serverApp.put('/update', (req, res) => {
    res.header('Access-Control-Allow-Origin', "*");
    res.header("Access-Control-Allow-Methods: GET,POST,PATCH,PUT,DELETE");

    const updatedItem = req.body.updatedItem;
    console.log(updatedItem, 'kkkk')
    // Find the product by productId and update all fields
    productItems.findOneAndUpdate(
        { productId: updatedItem.productId }, // Filter by productId
        { $set: updatedItem },                // Update entire object
        { new: true }                         // Return updated document
    )
    .then(updatedProduct => {
        if (!updatedProduct) {
            return res.status(404).send({ message: 'Product not found' });
        }
        console.log('Product updated:', updatedProduct);
        res.status(200).send({ message: 'Product updated successfully', updatedProduct });
    })
    .catch(err => {
        console.error('Error updating product:', err);
        res.status(500).send({ message: 'Internal server error', error: err });
    });
});


serverApp.delete('/delete/:productId', async (req, res) => {
  try {
    const productId = req.params.productId?.trim();
    console.log('Deleting product with productId:', productId);

    if (!productId) {
      return res.status(400).send({ error: 'productId is required' });
    }

    const deletedProduct = await productItems.findOneAndDelete({ productId: productId });

    if (!deletedProduct) {
      return res.status(404).send({ message: 'Product not found' });
    }

    res.status(200).send({ deleteStatus: 'deleted' , message: 'Product deleted successfully', deletedProduct });
  } catch (err) {
    console.error('Error deleting product:', err);
    res.status(500).send({ error: err.message });
  }
});

serverApp.get("/favicon.ico", (req, res) => res.status(204).end());



// upload image files

serverApp.post('/upload',  upload.array("files"),(req, res) => {
    console.log(req.body, 'file receives')
    console.log(req.files);
      //  res.header('Access-Control-Allow-Origin', "*")
      //  res.header("Access-Control-Allow-Methods: GET,POST,PATCH,PUT,DELETE")
      //  res.header('Access-Control-Allow-Headers', 'Content-Type');
      //  var newItem = {
      //   productId: req.body.newProduct.productId,
      //   productName: req.body.newProduct.productName,
      //   productCode: req.body.newProduct.productCode,
      //   productPrice: req.body.newProduct.productPrice,
      //   itemsAvailable: req.body.newProduct.itemsAvailable,
      //   productImageUrl: req.body.newProduct.productImageUrl,
      //  }
      //  var newProduct = new productItems(newItem);
       
      //  newProduct.save().then(
      //   (response)=> {
      //       console.log( response)
      //      res.send(response);
      //   }
      //  )
});


serverApp.use(express.json());      // keep AFTER multer route
serverApp.use(express.urlencoded({ extended: true }));
const PORT = 5000;
serverApp.listen(PORT, () => console.log(`Server running on port ${PORT}`));

