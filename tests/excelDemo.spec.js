const { test, expect } = require("@playwright/test");
const path = require('path');
const { writeExcelFile } = require('../excelDemo');

test("Download the file, Update, Upload the file", async ({ page }) => {
  await page.goto('https://selenium.qabible.in/index.php');
  await page.getByText("Table").click()
  await page.getByText("Table Data Download").click()
  // Start waiting for the download
  const downloadPromise = page.waitForEvent('download'); //This tells Playwright:"I'm expecting a file download."
  await page.getByText("Excel").nth(0).click()
  // Wait for the download
  const download = await downloadPromise; //waits until download completes, Now Playwright has the downloaded file.
  const filePath = path.join(
    __dirname,
    '../downloads/Obsqura Testing.xlsx'
  );  //creates a filepath
  await download.saveAs(filePath); //save it to downloads
  console.log("Excel downloaded")

  // Update the Excel file
  await writeExcelFile(filePath); //calls the function from Exceljs 
  console.log("Updated the file")

  //Upload File
  await page.goto('https://the-internet.herokuapp.com/upload');
  // set files on the actual file input element instead of the button
  const fileInput = page.locator('#file-upload');
  await fileInput.setInputFiles(filePath);
  await expect(fileInput).toHaveValue(/Obsqura Testing\.xlsx$/);//\. → Match a literal . (in regex, . normally means "any character", so we escape it with \). ends with $

  // await page.goto('https://tiiny.host/');
  // // set files on the actual file input element instead of the button
  // await page.locator('input[type="file"]').first().setInputFiles(filePath);
  // await expect(page.getByText('Obsqura Testing.xlsx')).toBeVisible()
  // console.log("Uploaded to the tinny.host website")
  //Login and upload
  // await page.locator("//input[@placeholder='Email']").fill("syonagarden@gmail.com")
  // await page.getByRole("button",{name:"Continue"}).click()
  // await page.getByRole("button",{name:"Login"}).click()
  // await page.getByPlaceholder("Email").fill('syonagarden@gmail.com')
  // await page.locator(".font-small.link").click()
  // await page.getByPlaceholder("Password").fill('TestPassword')
  // await page.getByRole("button",{name:"Login"}).click()
  // await page.getByRole("button",{name:"Upload file"}).nth(0).click()
  // await page.locator('input[type="file"]').first().setInputFiles(filePath);
  // await expect(page.getByText('Obsqura Testing.xlsx')).toBeVisible()
  // await page.getByRole("button",{name:"PUBLISH"}).click()
  // await expect(page.getByText("Try this next")).toBeVisible()
  // await page.getByRole("button",{name:"Continue"}).click()  
  // await page.getByText("Success!").waitFor({ state: 'visible' });
  // await expect(page.getByText("Success!")).toBeVisible()
  // await expect(page.getByText("Your project is now live")).toBeVisible()
  // console.log('Success popup displayed');




  //   const context = page.context(); //gets browser context from the page object
  //   const [gmailPage] = await Promise.all([ 
  //   context.waitForEvent('page'),
  //   await page.getByAltText("google logo").click()
  // ]);
  // await gmailPage.waitForLoadState();

  //   await gmailPage.locator("//input[@id='identifierId']").fill("syonagarden@gmail.com")
  //   await gmailPage.getByRole("button",{name:"Next"}).click()
  //   await gmailPage.locator("//input[@name='Passwd']").fill('testpassword');


  //await page.pause()
})


