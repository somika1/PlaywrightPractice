/**
 * like file upload, download is also an event
 * bt default filw will be downloaded to some temp location
 * with download, we can get the file name, saveAs the file from tep to specific loation
 * but for file handling we need extrenal libray from node i.e.fs(file system)
 * this fs will help to get the size of file and if file exists to the loaction or not
 */
import {expect, test} from "@playwright/test"
import fs from "fs";

test('file download test',async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/download');
    //inside all, we dont write await because we need those promises to execute in parallel mode
    //hence as soon as click happens, event is captured
    let [download]=await Promise.all([
        page.waitForEvent('download'),
        page.getByRole('link',{name:'some-file.txt'}).click()
    ]);
     
    //to get the file name
    let filename=download.suggestedFilename();
    console.log("file name is ", filename);
    let defaultPath=await download.path();
    console.log("default path:",defaultPath);

    //to check if any failure during download
    expect(await download.failure()).toBeNull; //donload.failure()returns null if no failure, so assertion is if its null then its passed
    //to save the file to specific location
    let filePath='./downloads/'+download.suggestedFilename()
    await download.saveAs(filePath);
    console.log("file path after save as ",filePath);
    //to check the existence of file 
    expect(fs.existsSync(filePath)).toBeTruthy();
    //or
    if(fs.existsSync(filePath))
        console.log("file exist at the location");
    else
        console.log("file does not exist");
    //to get the size of file use fs library form node
    let fileSize=fs.statSync(filePath).size;
    console.log("size of file",fileSize);
    expect(fileSize).toBeGreaterThan(0);
    await page.pause();

})