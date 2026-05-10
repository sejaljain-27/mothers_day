import fs from 'fs';
import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const API_KEY = process.env.VITE_ELEVENLABS_API_KEY;
// Using "Rachel" or "Bella" for a warm female voice. 
// "Aria" (9BWtsMINqrJLrRacOk9x) is extremely expressive. Let's use Aria.
const VOICE_ID = '9BWtsMINqrJLrRacOk9x';

const mothers = [
  {
    name: 'rekha',
    text: "Maa, aap mere liye kya ho, ye lafzon me bayaan nahi kiya ja sakta. Mere andar jo kuch bhi achha hai, wo sab aapke pyar aur sacrifices ki wajah se hai. Main chahe kitni bhi badi ho jaun, hamesha aapki wahi bachhi rahungi jise aapki blessings aur warmth ki zaroorat hai. Mujhe itna pyaar dene ke liye thank you Maa."
  },
  {
    name: 'usha',
    text: "Aapne hamesha mujhe apni bachhi ki tarah pyar kiya hai. Aapke support aur warmth ne mujhe hamesha safe aur loved feel karvaya hai. Apne bachhon ki itni achhi maa hote hue bhi, aapne apne dil me mere liye jagah banayi. Yahi baat aapko sabse special banati hai."
  },
  {
    name: 'diksha',
    text: "Aapko apne chhote se bachhe ka itne pyar aur patience se dhyan rakhte dekhna bahut inspiring hai. Aap apni life, responsibilities aur motherhood ko kitni beautifully balance kar rahi ho. Aapka bachha sach me lucky hai jise aap jaisi strong aur loving mother mili. Aapne motherhood ko itna powerful aur beautiful bana diya hai."
  },
  {
    name: 'aarchi',
    text: "Aapko ek maa bante dekhna, aur apne baby ki itne pyar se care karte dekhna sach me heartwarming hai. Aapki sleepless nights, sacrifices aur constant care, pyar ka sabse pure form hai. Aap bahut amazing kaam kar rahi ho, aur aapka baby aapko pa kar blessed hai."
  },
  {
    name: 'sarika',
    text: "Aap apni family ko itne pyar, patience aur care se manage karti ho. Apne bachhon ko bada karne ke saath saath sabko support karna sach me admirable hai. Aapki strength kai baar notice nahi hoti, par aaj ka ye tribute aapke liye hai."
  },
  {
    name: 'kanta',
    text: "Aap jahan bhi jaati ho, warmth, care aur positivity spread karti ho. Maa banna kabhi asaan nahi hota, phir bhi aap har responsibility ko itni grace aur strength ke sath handle karti ho. Ek itni achhi maa aur insaan banne ke liye thank you."
  }
];

async function generateAudio() {
  if (!API_KEY) {
    console.error("API KEY NOT FOUND in .env file");
    return;
  }

  for (const m of mothers) {
    console.log(`Generating audio for ${m.name}...`);
    try {
      const response = await axios({
        method: 'POST',
        url: `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`,
        headers: {
          'Accept': 'audio/mpeg',
          'xi-api-key': API_KEY,
          'Content-Type': 'application/json',
        },
        data: {
          text: m.text,
          model_id: 'eleven_multilingual_v2',
          voice_settings: {
            stability: 0.5,
            similarity_boost: 0.75,
            style: 0.2, 
            use_speaker_boost: true
          }
        },
        responseType: 'arraybuffer'
      });

      fs.writeFileSync(`./public/audio/${m.name}.mp3`, response.data);
      console.log(`Successfully saved ${m.name}.mp3`);
    } catch (e) {
      console.error(`Failed for ${m.name}:`, e.message);
      if (e.response && e.response.data) {
         console.error("Details:", Buffer.from(e.response.data).toString());
      }
    }
  }
}

generateAudio();
