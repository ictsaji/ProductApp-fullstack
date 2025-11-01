
// require the package mongoose 
const mongoose = require('mongoose');


//mongoose.connect('mongodb://localhost:27017/ProductsStorage');

// define a new schema variable from the package
const Schema = mongoose.Schema;


// declaring a schema to define the type of value and its key
var newProductSchema = new Schema(
    {
        productId : Number,
        productName : String,
        productCode: String,
        productPrice: Number,
        itemsAvailable: Number,
        productImageUrl: String

    }
);


// model creation-with Products as modelname, 
// newProductSchema as Schema,
// ProductsItems as collection name at mongodb
var productModel = mongoose.model('Products', newProductSchema, 'ProductsItems' )

module.exports = productModel;