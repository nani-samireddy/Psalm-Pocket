import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Naa Jeevitha Kaalamantha."
}

export default function SongPage() {
  const teluguTitle = "నా జీవితకాలమంత"
  const englishTitle = "Naa Jeevitha Kaalamantha."
  const teluguLyrics = `నా జీవితకాలమంత నిను కీర్తించిన చాలునా
నా సమస్త సంపద నీకిచ్చిన చాలునా
యేసు నీదు మేలులకై నే బదులుగా ఏమిత్తును
నా దేహమే యాగముగా అర్పించిన చాలునా
||నా జీవిత||

నా బాల్యమంతా నా తోడుగ నిలిచి
ప్రతి కీడు నుండి తప్పించినావు
యవ్వనకాలమున నే త్రోవ తొలగిన
మన్నించి నాతోనే కొనసాగినావు
ఎన్నో శ్రమలు ఆపదలన్నిటిలో
నను దైర్యపరిచి నను ఆదుకున్నావు
యేసు నీవే నీవే యేసు… నీవే నా సర్వస్వమూ
||నా జీవిత||

కన్నీటి రాత్రులు నే గడిపిన వెంటనే
సంతోష ఉదయాలు నాకిచ్చినావు
హృదయాశలన్ని నెరవేర్చినావు
యోగ్యుడను కాకున్న హెచ్చించినావు
ఎంతో ప్రేమ మితిలేని కృపను
నాపై చూపించి నను హత్తుకున్నావు
యేసు నీవే నీవే యేసు… నీవే నా ఆనందమూ
||నా జీవిత||



`
  const englishLyrics = `Naa Jeevitha Kaalamantha Ninu Keerthinchina Chaalunaa
Naa Samastha Sampada Neekichchina Chaalunaa
Yesu Needu Meelulakai Ne Badulugaa Emitthunu
Naa Dehame Yaagamugaa Arpinchina Chaalunaa
||Naa Jeevitha||

Naa Baalyamanthaa Naa Thoduga Nilichi
Prathi Keedu Nundi Thappinchinaavu
Yavvanakaalamuna Ne Throva Tholagina
Manninchi Naathone Konasaaginaavu
Enno Shramalu Aapadalannitilo
Nanu Dhairyaparachi Nanu Aadhukonnaaavu
Yesu Neeve Neeve Yesu Neeve Naa Sarwasawamuu
||Naa Jeevitha||

Kanneeti Raathrulu Ne Gadipina Ventane
Santhosha Udayaalu Naakichchinaavu
Hrudayaashalanni Neraverchinaavu
Yogyudanu Kaakunna Hechchinchinaavu
Entho Prema Mithileni Krupanu
Naapai Choopinchi Nanu Haththukunnaavu
Yesu Neeve Neeve Yesu Neeve Naa Aanandamuu
||Naa Jeevitha||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Naa Jeevitha Kaalamantha."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Naa Jeevitha Kaalamantha."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
