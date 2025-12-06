const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const StoreBook = sequelize.define("StoreBook", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  store_id: { type: DataTypes.INTEGER, allowNull: false },
  book_id: { type: DataTypes.INTEGER, allowNull: false },
  price: { type: DataTypes.FLOAT, allowNull: false },
  copies: { type: DataTypes.INTEGER, defaultValue: 1 },
  sold_out: { type: DataTypes.BOOLEAN, defaultValue: false },
}, { tableName: "store_books", timestamps: true });

module.exports = StoreBook;
