import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Devaa Mahonnathudaa."
}

export default function SongPage() {
  const teluguTitle = "దేవా మహోన్నతుడా"
  const englishTitle = "Devaa Mahonnathudaa."
  const teluguLyrics = `దేవా మహోన్నతుడా
మహిమా ప్రకాశితుడా (2)
పదివేలలో అతి సుందరుడా
కీర్తింతు మనసారా (2)
||దేవా||

వెలిసావు భువిలో మెస్సయ్యగా
ఎడారి బ్రతుకులో సెలయేరుగా (2)
నిస్సారమైన నా జీవితములో
చిగురించె ఆనందము (2)
||దేవా||

లేచాను ఒంటరి విశ్వాసినై
వెదికాను నీ దారి అన్వేషినై (2)
నీ దివ్య మార్గము దర్శించినా
ఫలియించె నా జన్మము (2)
||దేవా||


`
  const englishLyrics = `Devaa Mahonnathudaa
Mahimaa Prakaashithudaa (2)
Padivelalo Athi Sundarudaa
Keerthinthu Manasaaraa (2)
||Devaa||

Velisaavu Bhuvilo Messayyagaa
Edaari Brathukulo Selayerugaa (2)
Nissaaramaina Naa Jeevithamulo
Chigurinche Aanandamu (2)
||Devaa||

Lechaanu Ontari Vishwaasinai
Vedikaanu Nee Daari Anveshinai (2)
Nee Divya Maargamu Darshinchinaa
Phaliyinche Naa Janmamu (2)
||Devaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Devaa Mahonnathudaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Devaa Mahonnathudaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
