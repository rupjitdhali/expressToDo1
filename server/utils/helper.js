import fs from "fs/promises";

const dbPath = "./data.json";

async function readContent(file = dbPath) {
  let allData = await fs.readFile(file, "utf-8");
  // Handle empty file
  if (!allData || allData.trim() === "") {
    return [];
  }
  return JSON.parse(allData);
}

async function addContent(file, content) {
  await fs.writeFile(file, JSON.stringify(content, null, 2));
  console.log("File Created");
}

async function updateContent(file, content) {
  await fs.writeFile(file, JSON.stringify(content, null, 4));
  console.log("File Created");
}

async function deleteContent(file, content) {
  await fs.writeFile(file, JSON.stringify(content, null, 4));
  console.log("File Deleted");
}

export { readContent, addContent, updateContent, deleteContent };
