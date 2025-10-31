import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Yesayyaa Nee Maatalu."
}

export default function SongPage() {
  const teluguTitle = "యేసయ్యా నీ మాటలు"
  const englishTitle = "Yesayyaa Nee Maatalu."
  const teluguLyrics = `యేసయ్యా నీ మాటలు – తేనె కంటె మధురము
యేసయ్యా నీ మాటలు – రెండంచుల ఖడ్గము
నీ వాక్యమే దీపము…
నా త్రోవకు వెలుగై యున్నది
యేసయ్యా నీ మాటలు – తేనె కంటె మధురము
యేసయ్యా నీ మాటలు – జీవపు ఊటలు
కష్టములలో నష్టములలో
వ్యాధులలో నా వేదనలో (2)
ఆదరించును ఆవరించును
తీర్చి దిద్ది సరిచేయును
స్వస్థపరచును లేవనెత్తును
జీవమిచ్చి నడిపించును
యేసయ్యా నీ మాటలు – తేనె కంటె మధురము
యేసయ్యా నీ మాటలు – జీవపు ఊటలు
కష్టములలో నష్టములలో
వ్యాధులలో నా వేదనలో (2)
ఆదరించును ఆవరించును
తీర్చి దిద్ది సరిచేయును
స్వస్థపరచును లేవనెత్తును
జీవమిచ్చి నడిపించును (2)
యేసయ్యా నీ మాటలు – తేనె కంటె మధురము
యేసయ్యా నీ మాటలు – జీవపు ఊటలు

`
  const englishLyrics = `Yesayyaa Nee Maatalu – Thene Kante Madhuramu
Yesayyaa Nee Maatalu – Rendanchula Khadgamu
Nee Vaakyame Deepamu…
Naa Throvaku Velugai Yunnadhi
Yesayyaa Nee Maatalu – Thene Kante Madhuramu
Yesayyaa Nee Maatalu – Jeevapu Ootalu
Kashtamulalo Nashtamulalo
Vyaadhulalo Naa Vedhanalo (2)
Aadharinchunu Aavarinchunu
Theerchi Dhiddhi Saricheyunu
Swasthaparachunu Levanetthunu
Jeevamichchi Nadipinchunu
Yesayyaa Nee Maatalu – Thene Kante Madhuramu
Yesayyaa Nee Maatalu – Jeevapu Ootalu
Kashtamulalo Nashtamulalo
Vyaadhulalo Naa Vedhanalo (2)
Aadharinchunu Aavarinchunu
Theerchi Dhiddhi Saricheyunu
Swasthaparachunu Levanetthunu
Jeevamichchi Nadipinchunu (2)
Yesayyaa Nee Maatalu – Thene Kante Madhuramu
Yesayyaa Nee Maatalu – Jeevapu Ootalu

`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Yesayyaa Nee Maatalu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Yesayyaa Nee Maatalu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
