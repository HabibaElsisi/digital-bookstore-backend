const sequelize = require("../config/db");

const Author = require("./author");
const Book = require("./book");
const Store = require("./store");
const StoreBook = require("./storeBook");

Author.hasMany(Book, { foreignKey: "author_id" });
Book.belongsTo(Author, { foreignKey: "author_id" });


Store.belongsToMany(Book, { through: StoreBook, foreignKey: "store_id" });
Book.belongsToMany(Store, { through: StoreBook, foreignKey: "book_id" });

StoreBook.belongsTo(Book, { foreignKey: "book_id" });
StoreBook.belongsTo(Store, { foreignKey: "store_id" });

Book.hasMany(StoreBook, { foreignKey: "book_id" });
Store.hasMany(StoreBook, { foreignKey: "store_id" });

module.exports = {
  sequelize,
  Author,
  Book,
  Store,
  StoreBook,
};
