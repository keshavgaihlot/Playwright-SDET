const {test, expect} = require('@playwright/test')

test('Single File',async({page})=>{
await page.goto('https://qa-automation-practice.netlify.app/file-upload.html')

await page.waitForSelector('#file_upload')
 
await page.locator('#file_upload').click()

await page.locator('#file_upload').setInputFiles('tests\\uploadFiles\\LA_signature (1).jpeg')

await page.waitForTimeout(5000)

})

test.only('Multiple Files',async({page})=>{
await page.goto('https://davidwalsh.name/demo/multiple-file-upload.php')

//upload multiple files
await page.locator('#filesToUpload')
    .setInputFiles(['tests\\uploadFiles\\LA_signature (1).jpeg', 
                    'tests\\uploadFiles\\Lakshisignature (6).jpg.jpeg'])

await page.waitForTimeout(3000)

//verify files are uploaded
expect(await page.locator('#fileList li:nth-child(1)')).toHaveText('LA_signature (1).jpeg')
expect(await page.locator('#fileList li:nth-child(2)')).toHaveText('Lakshisignature (6).jpg.jpeg')

//removing files
await page.locator('#filesToUpload').setInputFiles([])
await page.waitForTimeout(3000)

//after removing files,verifying no files are present
expect(await page.locator('#fileList li:nth-child(1)')).toHaveText('No Files Selected')
await page.waitForTimeout(3000)

 })