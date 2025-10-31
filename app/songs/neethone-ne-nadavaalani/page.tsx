import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Neethone Ne Nadavaalani."
}

export default function SongPage() {
  const teluguTitle = "నీతోనే నే నడవాలని"
  const englishTitle = "Neethone Ne Nadavaalani."
  const teluguLyrics = `నీతోనే నే నడవాలని
నీలోనే నే నిలవాలని
నీవలె నే మారాలని
నీ సాక్షిగా నే బ్రతకాలని (2)
(నా) మదిలోని కోరిక నా యేసయ్యా
నే నీతోనే ఉండాలని (2)
నీతో నీతో నీతో నీతో
నీతో నీతో నీతో (2)
||నీతోనే||

దవళవర్ణుడా రత్న వర్ణుడా
పదివేల మందిలో అతి సుందరుడా (2)
సువర్ణ వీధులలో నీతోనే నడవాలని
నా మనసు కోరెను నజరేయుడా (2)
||నీతో||

కీర్తనీయుడా పూజ్యనీయుడా
స్తుతుల మధ్యలో స్తోత్రార్హుడా (2)
ఆ దివ్య నగరిలో నీతోనే నిలవాలని
నా హృది కోరెను నా యేసయ్యా (2)
||నీతో||


`
  const englishLyrics = `Neethone Ne Nadavaalani
Neelone Ne Nilavaalani
Neevale Ne Maaraalani
Nee Saakshiga Ne Brathakaalani (2)
(Naa) Madiloni Korika Naa Yesayyaa
Ne Neethone Undaalani (2)
Neetho Neetho Neetho Neetho
Neetho Neetho Neetho (2)
||Neethone||

Davalavarnudaa Rathna Varnudaa
Padivela Mandilo Athi Sundarudaa (2)
Suvarna Veedhulalo Neethone Nadavaalani
Naa Manasu Korenu Najareyudaa (2)
||Neetho||

Keerthaneeyudaa Poojyaneeyudaa
Sthuthula Madhyalo Sthothraarhudaa (2)
Aa Divya Nagarilo Neethone Nilavaalani
Naa Hrudi Korenu Naa Yesayyaa (2)
||Neetho||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Neethone Ne Nadavaalani."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Neethone Ne Nadavaalani."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
