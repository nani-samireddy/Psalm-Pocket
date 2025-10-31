import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Devaa Ee Jeevitham."
}

export default function SongPage() {
  const teluguTitle = "దేవా ఈ జీవితం"
  const englishTitle = "Devaa Ee Jeevitham."
  const teluguLyrics = `దేవా ఈ జీవితం నీకంకితం (2)
ఎన్ని కష్టాలైనా… ఎన్ని నష్టాలైనా…
నీతోనే నా జీవితం
వ్యాధి బాధలైనా… శోక సంద్రమైనా…
నీతోనే నా జీవితం (2)
||దేవా||

నీ ప్రేమను చూపించి – నీ కౌగిటిలో చేర్చి
నీ మార్గమునే నాకు చూపినావు (2)
నీతోనే నడచి – నీలోనే జీవించి
నీతోనే సాగెదను (2)
||ఎన్ని||


`
  const englishLyrics = `Devaa Ee Jeevitham Neekankitham (2)
Enni Kashtaalainaa… Enni Nashtaalainaa…
Neethone Naa Jeevitham
Vyaadhi Baadhalainaa… Shoka Sandramainaa…
Neethone Naa Jeevitham (2)
||Devaa||

Nee Premanu Choopinchi – Nee Kougitilo Cherchi
Nee Maargamune Naaku Choopinaavu (2)
Neethone Nadachi – Neelone Jeevinchi
Neethone Saagedhanu (2)
||Enni||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Devaa Ee Jeevitham."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Devaa Ee Jeevitham."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
