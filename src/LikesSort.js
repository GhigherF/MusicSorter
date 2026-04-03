import sound from "play-sound";
import fs from "fs";

let files = await fs.readdir('../../');
console.log(files)
