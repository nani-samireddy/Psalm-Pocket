import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Manasulokataaye Bhuvilo."
}

export default function SongPage() {
  const teluguTitle = "మనసులొకటాయే భువిలో"
  const englishTitle = "Manasulokataaye Bhuvilo."
  const teluguLyrics = `మనసులొకటాయే భువిలో
ఇరువురొకటాయే హృదిలో (2)
మనసు పరవశమై మధుర లాహిరిలో (2)
మనసులోని భావాలు
ఉరకలు వేసే ఈ వేళా
||మనసులొకటాయే||

ఎవరికెవరొక నాడు ఈ క్షణాన ఇచ్చోట
దేవ దేవుని సంకల్పం ఈ శుభ ఘడియా (2)
ఈ మధురమైన శుభవేళ (2)
ఒకరికొకరు తోడు నీడగా
సాగే ఈ తరుణం
||మనసులొకటాయే||

అనురాగం నీ ప్రాణమై అభిమానం నీ స్నేహమై
జీవితాంతం ఒకరికొకరు ప్రేమ మూర్తులుగా (2)
ఘన యేసుని దివ్య ఆశీస్సు (2)
జీవితాంతం నిండుగ మెండుగ
నీతో నిలిచే ఈ తరుణం
||మనసులొకటాయే||


`
  const englishLyrics = `Manasulokataaye Bhuvilo
Iruvurokataaye Hrudhilo (2)
Manasu Paravashamai Madhura Laahirilo (2)
Manasuloni Bhaavaalu
Urakalu Vese Ee Velaa
||Manasulokataaye||

Evarikevaroka Naadu Ee Kshanaana Ichchota
Deva Devuni Sankalpam Ee Shubha Ghadiyaa (2)
Ee Madhuramaina Shubhavela (2)
Okarikokaru Thodu Needagaa
Saage Ee Tharunam
||Manasulokataaye||

Anuraagam Nee Praanamai Abhimaanam Nee Snehamai
Jeevithaantham Okarikokaru Premamoorthulugaa (2)
Ghana Yesuni Divya Aasheessu (2)
Jeevithaantham Ninduga Menduga
Neetho Niliche Ee Tharunam
||Manasulokataaye||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Manasulokataaye Bhuvilo."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Manasulokataaye Bhuvilo."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
