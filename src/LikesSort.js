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

let files = await fs.readdir(PATH);
if (!existsSync(`${PATH}/../DisLikes`)) fs.mkdir(`${PATH}/../DisLikes`)
if (!existsSync(`${PATH}/../El Maniana`)) fs.mkdir(`${PATH}/../El Maniana`)

let song =`
02 Na Na Na (Na Na Na Na Na Na Na Na Na).flac
`
song = song.trim();

let player = spawn(ffplay.default,[`${PATH}/${song}`,"-nodisp"],
  { stdio: "ignore"})

async function menu(){
rl.question(`1 -- Like | 2 -- DisLike | 3 -- El Maniana\n`, async (answer)=>
  {
    switch(answer.trim())
    {
    case '1':{console.log('Like');player.kill();rl.close();break;}
    case '2':{
      console.log('DisLike');
      player.kill();
      player.once("exit",async ()=>await fs.rename(`${PATH}/${song}`,`${PATH}/../DisLikes/${song}`));
      rl.close();
      break;
    }
      case '3':{
      console.log('El Maniana');
      player.kill();
      player.once("exit",async ()=>await fs.rename(`${PATH}/${song}`,`${PATH}/../El Maniana/${song}`));
      rl.close();
      break;
    }
    default:console.log(answer);menu()
    }
  })
}
menu()















