import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Raath Andheri."
}

export default function SongPage() {
  const teluguTitle = "రాత్ అంధేరి"
  const englishTitle = "Raath Andheri."
  const teluguLyrics = `రాత్ అంధేరి దూర్ కహీ
ఏక్ దీప్ సుహానా జలే
దేఖ్ కే తారా సిస్లా కర్నే
బేత్లహేమ్ కో చలే (2)
లా లా లా – లా లా లా (4)
లా లా ల లా
లా లా లా – లా లా లా (4)
లా లా ల లా
ఆయా జహాన్ మీ ఆప్నో కి ఖాతిర్
హమ్ సి ప్యార్ కియా
హమ్ కో బచానే కో కెహనా కియా
ఆర్ కుర్ ఖుర్భాన్ హుయా (2)
దిల్ సే హమారీ జ్యోతి ఉసీకీ
హర్ దమ్ తేజు చలే
దేఖ్ కే తారా సిస్లా కర్నే
బేత్లహేమ్ కో చలే (2)
||రాత్||

సారే జహాన్ సే ప్యారా
ఉం చర్నీ మే మిలా
గౌశాలే మే ప్రభు హమారా
ముక్తిదాతా మిలా (2)
దిల్ సే హమారీ జ్యోతి ఉసీకీ
హర్ దమ్ తేజు చలే
దేఖ్ కే తారా సిస్లా కర్నే
బేత్లహేమ్ కో చలే (2)
||రాత్||


`
  const englishLyrics = `Raath Andheri Door Kahi
Ek Deep Suhaanaa Jale
Dekh Ke Thaaraa Sislaa Karne
Bethlahem Ko Chale (2)
Laa Laa Laa – Laa Laa Laa (4)
Laa Laa La Laa
Laa Laa Laa – Laa Laa Laa (4)
Laa Laa La Laa
Aayaa Jahaan Me Apno Ki Khaathir
Hum Se Pyaar Kiyaa
Hum Ko Bachaane Ko Kehnaa Kiyaa
Aur Kur Kurbhaan Huaa (2)
Dil Se Hamaari Jyothi Useeki
Har Dum Theju Chale
Dekh Ke Thaaraa Sislaa Karne
Bethlahem Ko Chale (2)
||Raath||

Saare Jahaan Se Pyaaraa
Un Charni Me Milaa
Goushaale Me Prabhu Hamaaraa
Mukthidaathaa Milaa (2)
Dil Se Hamaari Jyothi Useeki
Har Dum Theju Chale
Dekh Ke Thaaraa Sislaa Karne
Bethlahem Ko Chale (2)
||Raath||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Raath Andheri."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Raath Andheri."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
