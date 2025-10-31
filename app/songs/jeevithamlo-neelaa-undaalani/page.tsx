import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Jeevithamlo Neelaa Undaalani."
}

export default function SongPage() {
  const teluguTitle = "జీవితంలో నీలా ఉండాలని"
  const englishTitle = "Jeevithamlo Neelaa Undaalani."
  const teluguLyrics = `జీవితంలో నీలా ఉండాలని
యేసు నాలో ఎంతో ఆశున్నది (2)
తీరునా నా కోరిక
చేరితి ప్రభు పాదాల చెంత (2)
||జీవితంలో||

కూర్చుండుటలో నిలుచుండుటలో
మాట్లాడుటలో ప్రేమించుటలో (2)
నీలాగే నడవాలని
నీ చిత్తం నెరవేర్చని
నీలాగే నడవాలని.. యేసయ్యా
నీ చిత్తం నెరవేర్చని
నీలాగే నడిచి
నీ చిత్తం నెరవేర్చి
నీ దరికి చేరాలని (2)
||తీరునా||

పరిశుద్ధతలో ప్రార్ధించుటలో
ఊపవాసములొ ఉపదేశములో (2)
నీలాగే బ్రతకాలని
నీ చిత్తం నెరవేర్చని
నీలాగే బ్రతకాలని.. యేసయ్యా
నీ చిత్తం నెరవేర్చని
నీలాగే బ్రతికి
నీ చిత్తం నెరవేర్చి
నీ దరికి చేరాలని (2)
||తీరునా||


`
  const englishLyrics = `Jeevithamlo Neelaa Undaalani
Yesu Naalo Entho Aashunnadi (2)
Theerunaa Naa Korika
Cherithi Prabhu Paadaala Chentha (2)
||Jeevithamlo||

Koorchundutalo Niluchundutalo
Maatlaadutalo Preminchutalo (2)
Neelaage Nadavaalani
Nee Chiththam Neraverchani
Neelaage Nadavaalani.. Yesayyaa
Nee Chiththam Neraverchani
Neelaage Nadichi
Nee Chiththam Neraverchi
Nee Dariki Cheraalani (2)
||Theerunaa||

Parishudhdhathalo Praardhinchutalo
Upavaasamulo Upadeshamulo (2)
Neelaage Brathakaalani
Nee Chiththam Neraverchani
Neelaage Brathakaalani.. Yesayyaa
Nee Chiththam Neraverchani
Neelaage Brathiki
Nee Chiththam Neraverchi
Nee Dariki Cheraalani (2)
||Theerunaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Jeevithamlo Neelaa Undaalani."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Jeevithamlo Neelaa Undaalani."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
