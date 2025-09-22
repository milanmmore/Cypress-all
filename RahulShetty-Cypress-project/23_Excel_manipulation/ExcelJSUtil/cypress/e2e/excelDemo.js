const ExcelJS = require('exceljs');

async function writeExcelTest(searchText, replaceText, change, filePath) 

{

const workbook = new ExcelJS.Workbook();
await workbook.xlsx.readFile(filePath);
//"/Users/admin/Documents/cypress/RahulShetty-Cypress-project/23_Excel_manipulation/ExcelJSUtil/excelDemoTest.xlsx");
const worksheet = workbook.getWorksheet('Sheet1');
const output = await readExcelTest(worksheet,searchText,replaceText);

const cell = worksheet.getCell(output.row,output.column+change.colChange);
cell.value = replaceText;
await workbook.xlsx.writeFile(filePath);

}

async function readExcelTest(worksheet,searchText) {
    let output = {row:-1,column:-1}
    worksheet.eachRow((row,rowNumber) => 
    {

        row.eachCell((cell, colNumber) => 
        {
            if (cell.value == searchText) 
        {
            output.row = rowNumber;
            output.column = colNumber;
            console.log(cell.value);
            console.log(rowNumber);
            console.log(colNumber);
        }
        })
    })
    return output;
}

writeExcelTest("Banana", 200 , {rowChange:0,colChange:2}, "/Users/admin/Documents/cypress/RahulShetty-Cypress-project/23_Excel_manipulation/ExcelJSUtil/excelDemoTest.xlsx");
//update Mango price to 200
