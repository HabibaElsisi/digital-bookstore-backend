const PDFDocument = require("pdfkit");
const { Store, Book, Author, StoreBook } = require("../models/index");

const getReport = async (storeId) => {
  const store = await Store.findByPk(storeId);
  if (!store) throw new Error("Store not found");


  const topBooksRecords = await StoreBook.findAll({
    where: { store_id: store.id },
    include: [{ model: Book, include: [Author] }],
    order: [["price", "DESC"]],
    limit: 5,
  });


  const allStoreBooks = await StoreBook.findAll({
    where: { store_id: store.id },
    include: [{ model: Book, include: [Author] }],
  });

  const authorCountMap = {};
  allStoreBooks.forEach((sb) => {
    const authorName = sb.Book.Author.name;
    authorCountMap[authorName] = (authorCountMap[authorName] || 0) + 1;
  });

  const topAuthors = Object.entries(authorCountMap)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);


  const pdfDoc = new PDFDocument();


  const safeStoreName = store.name.replace(/[^a-z0-9]/gi, "_");

  const fileName = `${safeStoreName}-Report-${new Date().toISOString().split("T")[0]}.pdf`;


  pdfDoc.fontSize(20).text(`Report for ${store.name}`, { underline: true });
  pdfDoc.moveDown();

  pdfDoc.fontSize(16).text("Top 5 Priciest Books:");
  topBooksRecords.forEach((sb, index) => {
    pdfDoc.text(
      `${index + 1}. ${sb.Book.name} by ${sb.Book.Author.name} - $${sb.price.toFixed(2)}`
    );
  });

  pdfDoc.moveDown();
  pdfDoc.fontSize(16).text("Top 5 Prolific Authors:");
  topAuthors.forEach(([authorName, count], index) => {
    pdfDoc.text(`${index + 1}. ${authorName} - ${count} books`);
  });

  return { pdfDoc, fileName };
};

module.exports = { getReport };
