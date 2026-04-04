import ffplay from "ffplay-static" ;
import fs from "fs/promises";
import { spawn } from "child_process";
import { existsSync } from "fs";
import readline from 'readline';

const PATH = 'D://Music/Likes';
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const question = (q) => new Promise(resolve => rl.question(q, resolve));
const waitExit = (proc) => new Promise(res => proc.once('exit', res));


let files = await fs.readdir(PATH);
if (!existsSync(`${PATH}/../DisLikes`)) fs.mkdir(`${PATH}/../DisLikes`)
if (!existsSync(`${PATH}/../El Maniana`)) fs.mkdir(`${PATH}/../El Maniana`)


files = files.sort(()=>Math.random()-0.5);


for (let song of files){
  let player = spawn(ffplay.default,[`${PATH}/${song}`,"-nodisp"],
  { stdio: "ignore"})
    console.log(song)
    const answer = await question(`1 -- Like | 2 -- DisLike | 3 -- El Maniana\n`);
    switch(answer.trim())
    {
    case '1':{console.log('Like');player.kill();await waitExit(player);break;}
      
    case '2':{
      console.log('DisLike');
      player.kill();
      await waitExit(player);
      await fs.rename(`${PATH}/${song}`,`${PATH}/../DisLikes/${song}`);
      break;
    }
      case '3':{
      console.log('El Maniana');
      player.kill();
      await waitExit(player);
      await fs.rename(`${PATH}/${song}`,`${PATH}/../El Maniana/${song}`);
      break;
    }
    default:console.log(answer);menu()
    }
}













