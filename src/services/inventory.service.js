const fs = require("fs");
const csv = require("csv-parser");
const { Author, Book, Store, StoreBook } = require("../models/index");

const uploadInventory = async (file) => {
  if (!file) throw new Error("No file provided");

  const results = [];


  await new Promise((resolve, reject) => {
    fs.createReadStream(file.path)
      .pipe(csv())
      .on("data", (row) => results.push(row))
      .on("end", () => resolve())
      .on("error", (err) => reject(err));
  });


  for (const row of results) {
    const { store_name, store_address, book_name, pages, author_name, price } = row;

    const [store] = await Store.findOrCreate({
      where: { name: store_name, address: store_address },
    });

    const [author] = await Author.findOrCreate({
      where: { name: author_name },
    });

    const [book] = await Book.findOrCreate({
      where: { name: book_name, author_id: author.id },
      defaults: { pages: parseInt(pages, 10) },
    });

    const [storeBook, created] = await StoreBook.findOrCreate({
      where: { store_id: store.id, book_id: book.id },
      defaults: {
        price: parseFloat(price),
        copies: 1,
        sold_out: false,
      },
    });

    if (!created) {
      storeBook.copies += 1;
      storeBook.price = parseFloat(price); 
      await storeBook.save();
    }
  }

  fs.unlinkSync(file.path);
};

module.exports = {
  uploadInventory,
};
