import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Naa Jeevitham Prabhu Neekankitham."
}

export default function SongPage() {
  const teluguTitle = "నా జీవితం ప్రభు నీకంకితం"
  const englishTitle = "Naa Jeevitham Prabhu Neekankitham."
  const teluguLyrics = `
నా జీవితం ప్రభు నీకంకితం
నీ సేవకై నే అర్పింతును (2)
నీ మహిమను నేను అనుభవించుటకు
నను కలుగజేసియున్నావు దేవా (2)
నీ నామమును మహిమ పరచు
బ్రతుకు నాకనుగ్రహించు (2)
||నా జీవితం||

కీర్తింతును నా దేవుని నే
ఉన్నంత కాలం (2)
తేజోమయా నా దైవమా
నీ కీర్తిని వర్ణించెద (2)
||నా జీవితం||



`
  const englishLyrics = `
Naa Jeevitham Prabhu Neekankitham
Nee Sevakai Ne Arpinthunu (2)
Nee Mahimanu Nenu Anubhavinchutaku
Nanu Kalugajesiyunnaavu Devaa (2)
Nee Naamamunu Mahima Parachu
Brathuku Naakanugrahinchu (2)
||Naa Jeevitham||

Keerthinthunu Naa Devuni Ne
Unnantha Kaalam (2)
Thejomayaa Naa Daivamaa
Nee Keerthini Varnincheda (2)
||Naa Jeevitham||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Naa Jeevitham Prabhu Neekankitham."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Naa Jeevitham Prabhu Neekankitham."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
