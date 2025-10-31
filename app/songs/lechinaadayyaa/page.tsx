import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Lechinaadayyaa."
}

export default function SongPage() {
  const teluguTitle = "లేచినాడయ్యా"
  const englishTitle = "Lechinaadayyaa."
  const teluguLyrics = `
లేచినాడయ్యా
మరణపు ముళ్ళు విరిచి లేచినాడయ్యా (2)
పరమ తండ్రి తనయుడు పరిశుద్ధాత్ముడు
మహిమా స్వరూపుడై లేచినాడయ్యా
విజయుడై జయశీలుడై
సజీవుడై పరిశుద్ధాత్ముడై (2)
క్రీస్తు లేచెను హల్లెలూయా
సాతాను ఓడెను హల్లేలూయా
క్రీస్తు లేచెను హల్లెలూయా
మరణాన్ని గెలిచెను హల్లేలూయా
||లేచినాడయ్యా||

శ్రమలనొందెను సిలువ మరణమొందెను
లేఖనములు చెప్పినట్లు తిరిగి లేచెను (2)
విజయుడై జయశీలుడై
సజీవుడై పరిశుద్ధాత్ముడై (2)
||క్రీస్తు||

జీవ మార్గము మనకు అనుగ్రహించెను
మన పాపములన్ని తుడిచివేసెను (2)
ప్రేమయై మనకు జీవమై
వెలుగునై మంచి కాపరియై (2)
||క్రీస్తు||



`
  const englishLyrics = `
Lechinaadayyaa
Maranapu Mullu Virichi Lechinaadayyaa (2)
Parama Thandri Thanayudu – Parishuddhaathmudu
Mahimaa Swaroopudai Lechinaadayyaa (2)
Vijayudai Jayasheeludai
Sajeevudai Parishuddhaathmudai (2)
Kreesthu Lechenu Hallelujah
Saathaanu Odenu Hallelujah
Kreesthu Lechenu Hallelujah
Marananni Gelichenu Hallelujah
||Lechinaadayyaa||

Shramalanondenu Siluva Maranamondenu
Lekhanamulu Cheppinatlu Thirigi Lechenu (2)
Vijayudai Jayasheeludai
Sajeevudai Parishuddhaathmudai (2)
||Kreesthu||

Jeeva Maargamu Manaku Anugrahinchenu
Mana Paapamulanni Thudichivesenu (2)
Premayai Manaku Jeevamai
Veluganai Manchi Kaapariyai (2)
||Kreesthu||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Lechinaadayyaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Lechinaadayyaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
