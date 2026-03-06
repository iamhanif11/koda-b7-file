const readline = require ("node:readline/promises");
const {stdin: input, stdout: output} = require("node:process");
const fs = require("node:fs/promises");
const path = require("node:path");

const dirFile = path.join(__dirname, "data.json");
const rl = readline.createInterface({input, output});

async function readFile() {
  try{
    const content = await fs.readFile(dirFile, "utf-8");
    return JSON.parse(content);
  } catch (err) {
    return[];
  }
}

async function viewFile(){
  const file = await readFile();

  if(file.length === 0){
    console.log("File Kosong!");
  } else {
    file.forEach((item, index) => {
      console.log(`${index + 1}.${item}`);
    });
  }
}

async function saveFile(file) {
  await fs.promises.writeFile(dirFile, JSON.stringify(file, null, 2));
}

async function addFile() {
  const inputFile = await rl.question("Masukkan file baru: ");
  const file = await readFile();

  file.push(inputFile);
  await saveFile(file);

  console.log(`Berhasil menambahkan data: ${inputFile}`);
}

async function changeFile() {
  await viewFile();
  const file = await readFile();

  if (file.length === 0) return;

  const noInput = await rl.question("Pilih file yang ingin diubah: ")
  const index = parseInt(noInput) - 1;

  if(index >= 0 && index < file.length) {
    const newFile = await rl.question(" Masukkan file pengganti: ");
    file[index] = newFile;

    await saveFile(file);
    console.log("Data berhasil diubah");
  } else {
    console.log("Error")
  }
}

async function deleteFile() {
  await viewFile();
  const file = await readFile();

  if (file.length === 0) return;

  const noInput = await rl.question("Pilih file yang ingin dihapus");
  const index = parseInt(noInput) - 1;

  if(index >= 0 && index < file.length){
    const delFile = file.splice(index, 1);

    await saveFile(file);
    console.log("Berhasil hapus file");
  } else {
    console.log("Error")
  }
}

async function feature() {
  let processFeature = true;

  while ( processFeature) {
    console.log("Feature");
    console.log("1. Tambah File");
    console.log("2. Hapus File");
    console.log("3. Ubah File");
    console.log("4. Lihat File");
    console.log("5. Keluar");

    const choice = await rl.question("Pilih Fitur(1-5): ");

    try {
      if (choice === "1") await addFile();
      else if (choice === "2") await deleteFile();
      else if (choice === "3") await changeFile();
      else if (choice === "4") await viewFile();
      else if (choice === "5") {
        console.log("Keluar");
        processFeature = false;
      } else {
        console.log("Pilihan tidak valid");
      }
    } catch (error){
      console.log("Terjadi kesalahan: ", error);
    }
  }
  rl.close()
}
feature();