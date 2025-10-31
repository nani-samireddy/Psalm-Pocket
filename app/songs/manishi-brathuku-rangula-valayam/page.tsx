import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Manishi Brathuku Rangula Valayam."
}

export default function SongPage() {
  const teluguTitle = "మనిషి బ్రతుకు రంగుల వలయం"
  const englishTitle = "Manishi Brathuku Rangula Valayam."
  const teluguLyrics = `మనిషి బ్రతుకు రంగుల వలయం
ఆ బ్రతుకే క్షణ భంగురం (2)
మారాలి ప్రతి హృదయం
వెదకాలి క్రీస్తు రాజ్యము (2)
||మనిషి||

గడ్డి పువ్వురా మనిషి జీవితం
గాలి వీచగా రాలిపోవును (2)
గాలిలో నిలువని దీపమురా ఇది
గాలిలో ఎగిరే గాలిపటం రా (2)
తెలుసుకో ఓ మానవా
ఈ క్షణమే ప్రభు యేసుని (2)
||మనిషి||

ఆత్మ వెళ్లగా శవమని నిన్ను
ఇంట నుంచరు పంచ చేర్చెదరు (2)
ఇరుగు పొరుగువారు కూడ కొందరు
వల్లకాటి వరకే వచ్చెదరు (2)
తెలుసుకో ఓ మానవా
ఈ క్షణమే ప్రభు యేసుని (2)
||మనిషి||

ధనమున్నదని గర్వించకురా
ధనమే నీకు తోడు రాదురా (2)
లోకమే నీకు అశాశ్వతంబురా
పరలోకమే నీకు శాశ్వతంబురా (2)
తెలుసుకో ఓ మానవా
ఈ క్షణమే ప్రభు యేసుని (2)
||మనిషి||


`
  const englishLyrics = `Manishi Brathuku Rangula Valayam
Aa Brathuke Kshana Bhanguram (2)
Maaraali Prathi Hrudayam
Vedakaali Kreesthu Raajyamu (2)
||Manishi||

Gaddi Puvvuraa Manishi Jeevitham
Gaali Veechagaa Raalipovunu (2)
Gaalilo Niluvani Deepamuraa Idi
Gaalilo Egire Gaalipatam Raa (2)
Thelusuko O Maanavaa
Ee Kshaname Prabhu Yesuni (2)
||Manishi||

Aathma Vellagaa Shavamani Ninnu
Inta Nuncharu Pancha Cherchedaru (2)
Irugu Poruguvaaru Kooda Kondaru
Vallakaati Varake Vachchedaru (2)
Thelusuko O Maanavaa
Ee Kshaname Prabhu Yesuni (2)
||Manishi||

Dhanamunnadani Garvinchakuraa
Dhaname Neeku Thodu Raaduraa (2)
Lokame Neeku Ashaashwathamburaa
Paralokame Neeku Shaashwathamburaa (2)
Thelusuko O Maanavaa
Ee Kshaname Prabhu Yesuni (2)
||Manishi||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Manishi Brathuku Rangula Valayam."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Manishi Brathuku Rangula Valayam."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
