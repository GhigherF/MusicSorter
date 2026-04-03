import ffplay from "ffplay-static" ;
import fs from "fs/promises";
import { spawn } from "child_process";
import { existsSync } from "fs";
import readline from 'readline';

const PATH = '../../../Likes';
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let files = await fs.readdir(PATH);
if (!existsSync(`${PATH}/DisLikes`)) fs.mkdir(`${PATH}/DisLikes`)


let player = spawn(ffplay.default,[`${PATH}/Depeche Mode - Never Let Me Down Again.mp3`,"-nodisp"],
  { stdio: "ignore"})

function menu(){
rl.question(`1 -- Like | 2-- DisLike\n`,(answer)=>
  {
    switch(answer.trim()){
    case '1':{console.log('Like'); player.kill();rl.close();break;}
    case '2':console.log('DisLike');menu();
    default:console.log(answer);menu()
    }
  })
}
menu()
