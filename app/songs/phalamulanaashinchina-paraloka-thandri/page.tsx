import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Phalamulanaashinchina Paraloka Thandri."
}

export default function SongPage() {
  const teluguTitle = "ఫలములనాశించిన పరలోక తండ్రి"
  const englishTitle = "Phalamulanaashinchina Paraloka Thandri."
  const teluguLyrics = `ఫలములనాశించిన పరలోక తండ్రి
తేరి చూచుచున్నాడు నీ వైపు (2)
ప్రేమతో నిను పెంచిన ప్రియ తోటమాలి
పరీక్షించుచున్నాడు నీ కాపు (2)
ఫలియించకుండుట నీకు న్యాయమా
యజమాని సహనముతో చెలగాటమా (2)
ఐగుప్తు నుండి పెరికి తెచ్చినాడు
సంఘ ద్రాక్ష తోటలో నిన్ను నాటినాడు (2)
చుట్టు త్రవ్వి ఎరువు వేసి నీరు పోసినాడు (2)
తన స్వాస్థ్యముగా నిను ప్రత్యేకపరచినాడు (2)
||ఫలియించకుండుట||

వెదకినప్పుడు నీ యొద్ద ఫలము లేక యుంటే
ఆకులతో నిను చూసి తండ్రి సంతసించునా (2)
ఇవ్వబడిన సమయములో వర్ధిల్లకుంటే (2)
మోడులాంటి నిన్ను ఇంక నరికివేయకుండునా (2)
||ఫలియించకుండుట||


`
  const englishLyrics = `Phalamulanaashinchina Paraloka Thandri
Theri Choochuchunnaadu Nee Vaipu (2)
Prematho Ninu Penchina Priya Thotamaali
Pareekshinchuchunnaadu Nee Kaapu (2)
Phaliyinchakunduta Neeku Nyaayamaa
Yajamaani Sahanamutho Chelagaatamaa (2)
Aiguputhu Nundi Periki Thechchinaadu
Sangha Draaksha Thotalo Ninnu Naatinaadu (2)
Chuttu Thravvi Eruvu Vesi Neeru Posinaadu (2)
Thana Swaasthyamugaa Ninu Prathyekaparachinaadu (2)
||Phaliyinchakunduta||

Vedakinappudu Nee Yodda Phalamu Leka Yunte
Aakulatho Ninu Choosi Thandri Santhasinchunaa (2)
Ivvabadina Samayamulo Vardhillakunte (2)
Modulaanti Ninnu Inka Narikiveyakundunaa (2)
||Phaliyinchakunduta||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Phalamulanaashinchina Paraloka Thandri."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Phalamulanaashinchina Paraloka Thandri."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
