import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Madhuram Ee Shubha Samayam."
}

export default function SongPage() {
  const teluguTitle = "మధురం ఈ శుభ సమయం"
  const englishTitle = "Madhuram Ee Shubha Samayam."
  const teluguLyrics = `మధురం ఈ శుభ సమయం
అతి మధురం వివాహ బంధం (2)
ఆనందమే ఇరువురి హృదయం (2)
జత కలిసె ఈ తరుణంలో (2)
నవ దంపతులకు స్వాగతం
||మధురం||

ఆ దేవుని దీవెనలు ఎల్లవేళలా మీకుండగా
అబ్రహాము శారా వాలే ఏ క్షణమైనా వీడక (2)
మీ జీవిత సంద్రాన – ఎన్ని కష్టాలు ఎదురైనా (2)
ఒకరికొకరు తోడుగా కలకాలం నిలవాలి
||మధురం||

ప్రేమకు ప్రతి రూపమే మీ పరిణయము
మనసులో వెలియగ మమతలు విరబూయగా (2)
అనురాగ పూవులే మీ ఇంట పూయగా (2)
మీ దాంపత్యం అందరికి కలకాలం నిలవాలి
||మధురం||


`
  const englishLyrics = `Madhuram Ee Shubha Samayam
Athi Madhuram Vivaaha Bandham (2)
Aanandame Iruvuri Hrudayam (2)
Jatha Kalise Ee Tharunamlo (2)
Nava Dhampathulaku Swaagatham
||Madhuram||

Aa Devuni Deevenalu Ellavelala Meekundagaa
Abrahaamu Saaraa Vale Ae Kshanamaina Veedaka (2)
Mee Jeevitha Sandraana – Enni Kashtaalu Edurainaa (2)
Okarikokaru Thodugaa Kalakaalam Nilavaali
||Madhuram||

Premaku Prathi Roopame Mee Parinayamu
Manasule Veliyaga Mamathalu Virabooyagaa (2)
Anuraaga Poovule Mee Inta Pooyagaa (2)
Mee Dhaampathyam Andariki Kalakaalam Nilavaali
||Madhuram||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Madhuram Ee Shubha Samayam."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Madhuram Ee Shubha Samayam."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
