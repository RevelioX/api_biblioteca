const mongoose = require("mongoose");

mongoose.connect("mongodb://localhost:27017/bibliotecta",{
    useUnifiedtopology: true,
    useNewUrlParser: true,
});

const LibrosSchema = new mongoose.Schema({
    titulo: String,
    autor: String
}, {collection: 'libros'});

const Libro = mongoose.model('Libro', LibrosSchema);

module.exports = Libro;