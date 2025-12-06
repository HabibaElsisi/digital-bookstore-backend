const asyncHandler=require("./../utils/async-handler.js")
const storeService=require("./../services/store.service.js")

const getReport = asyncHandler(async (req, res) => {
  const storeId = req.params.id;

  const { pdfDoc, fileName } = await storeService.getReport(storeId);

  res.setHeader("Content-Type", "application/pdf");
  res.setHeader("Content-Disposition", `attachment; filename="${fileName}"`);

  pdfDoc.pipe(res);
  pdfDoc.end();
});



module.exports={
    getReport
}