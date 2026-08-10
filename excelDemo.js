//to install excel - npm install exceljs
const ExcelJs = require('exceljs') //Imports the exceljs package.This package allows you to read, write, and modify Excel (.xlsx) files.

async function writeExcelFile(filePath){ //Accepts the Excel file path as a parameter.
    const workbook = new ExcelJs.Workbook(); //A workbook represents the entire Excel file.
    //await workbook.xlsx.readFile("C:/Users/pc/Downloads/Obsqura Testing.xlsx")//taking entire office, in that selecting xlsx. change the backward path to forward path
    await workbook.xlsx.readFile(filePath) //Loads the Excel file into memory.
    const worksheet = workbook.getWorksheet("Sheet1") //Selects the worksheet named Sheet1.
    const output = await readExcelFile(worksheet) //Calls another function that searches the worksheet for:(particular name), returns row number and column of paticular cell
    // ensure the cell was found before reassigning
    if (!output || output.row < 1 || output.col < 1) { //Check whether the value exists
      console.error('Target cell not found in worksheet. No changes made.')
      return
    }
    // reassign the cell with new value
    const cell = worksheet.getCell(output.row, output.col)
    cell.value = "Shwetha"
    //await workbook.xlsx.writeFile("C:/Users/pc/Downloads/Obsqura Testing.xlsx")
    await workbook.xlsx.writeFile(filePath) 
}
async function readExcelFile(worksheet){
  const output = {row:-1,col:-1}
  worksheet.eachRow((row,rownumber)=>{
      row.eachCell((cell,colNumber)=>{
        //console.log(cell.value)
        if(cell.value === 'Bradley Greer'){
          output.row =rownumber
          output.col = colNumber
        }
      })
    })
    return output
}
//writeExcelFile();
module.exports = {
    writeExcelFile
};