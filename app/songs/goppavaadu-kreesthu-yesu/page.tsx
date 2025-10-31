import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Goppavaadu Kreesthu Yesu."
}

export default function SongPage() {
  const teluguTitle = "గొప్పవాడు క్రీస్తు యేసు"
  const englishTitle = "Goppavaadu Kreesthu Yesu."
  const teluguLyrics = `గొప్పవాడు – క్రీస్తు యేసు – పుట్టినాడు నీ కోసం
పాటలు పాడి – నాట్యము చేసి – ఆరాధింప రారండి (2)
ప్రేమామయుడు మహిమాన్వితుడు
ఉన్నవాడు అనువాడు (2)
మహిమ ఘనత నిత్యం యేసుకు
హ్యాపీ క్రిస్మస్ మెర్రి క్రిస్మస్
||గొప్పవాడు||

ఆశ్చర్యకార్యాలు చేసేవాడు యేసు
నీ పాప జీవితం మార్చేవాడు యేసు (2)
నీ బాధలన్ని తీర్చేవాడు యేసు
సంతోష జీవితం ఇచ్ఛేవాడు యేసు (2)
||మహిమ||

నీ రోగాలను స్వస్థపరచునేసు
నీ శాపాలను తీసివేయునేసు (2)
నీ శోకాలను మాన్పివేయునేసు
పరలోక భాగ్యం నీకు ఇచ్చునేసు (2)
||మహిమ||


`
  const englishLyrics = `Goppavaadu – Kreesthu Yesu – Puttinaadu Nee Kosam
Paatalu Paadi – Naatyamu Chesi – Aaraadhimpa Raarandi (2)
Premaamayudu Mahimaanvithudu
Unnavaadu Anuvaadu (2)
Mahima Ghanatha Nithyam Yesuke
Happy Christmas Merry Christmas
||Goppavaadu||

Aascharyakaaryaalu Chesevaadu Yesu
Nee Paapa Jeevitham Maarche Vaadu Yesu (2)
Nee Baadhalanni Theerchevaadu Yesu
Santhosha Jeevitham Ichchevaadu Yesu (2)
||Mahima||

Nee Rogaalanu Swasthaparachunesu
Nee Shaapaalanu Theesiveyunesu (2)
Nee Shokaalanu Maanpiveyunesu
Paraloka Bhaagyam Neeku Ichchunesu (2)
||Mahima||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Goppavaadu Kreesthu Yesu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Goppavaadu Kreesthu Yesu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
