import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Mana Desham."
}

export default function SongPage() {
  const teluguTitle = "మన దేశం"
  const englishTitle = "Mana Desham."
  const teluguLyrics = `మన దేశం భారత దేశం
మన రాజ్యం దేవుని రాజ్యం (2)
స్తుతి ఆరాధన నా ఊపిరి
ప్రేమానురాగము నా జీవితం (2)
మన దేశం కానాను దేశం
మన రాజ్యం దేవుని రాజ్యం (2)
స్తుతి ఆరాధన నా ఊపిరి
ప్రేమానురాగము నా జీవితం (6)

`
  const englishLyrics = `Mana Desham Bhaaratha Desham
Mana Raajyam Devuni Raajyam (2)
Sthuthi Aaradhana Naa Oopiri
Premaanuraagamu Naa Jeevitham (2)
Mana Desham Kaanaanu Desham
Mana Raajyam Devuni Raajyam (2)
Sthuthi Aaradhana Naa Oopiri
Premaanuraagamu Naa Jeevitham (6)

`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Mana Desham."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Mana Desham."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
