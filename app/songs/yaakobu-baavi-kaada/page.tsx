import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Yaakobu Baavi Kaada."
}

export default function SongPage() {
  const teluguTitle = "యాకోబు బావి కాడ"
  const englishTitle = "Yaakobu Baavi Kaada."
  const teluguLyrics = `యాకోబు బావి కాడ యేసయ్యను చూసానమ్మా
ఎండా వేళ ఎంతో అలసి ఒంటరిగా ఉన్నాడమ్మా (2)
దాపు చేరి నన్ను చూసి దాహమని అడిగాడమ్మా (2)
నేనిచ్చుఁ నీళ్లు నీకు ఎన్నడు దప్పిక కావన్నాడే (2)
||యాకోబు||

అయ్యా నే సమరయ స్త్రీని – మీరేమో యూదులాయె
మీకు మాకు ఏనాడైనా – సాంగత్యము లేకపాయె (2)
నేనిచ్చుఁ నీళ్లు మీరు ఎలా పుచ్చుకుంటారయ్యా (2)
చేదుటకు ఏమి లేదు నాకెట్లు ఇస్తావయ్యా (2)
||యాకోబు||

అయినా నీళ్లు నాకు ఇమ్మని నేనడిగానే
నీళ్లు నీకు ఇస్తాగాని నీ భర్తను రమ్మన్నాడే (2)
అయ్యా నే ఒంటరిదాన్ని నాకెవ్వరు లేరన్నానే (2)
లొపేమి ఎరగనట్టు లోగుట్టు దాచినానే (2)
||యాకోబు||

నీకు భర్త లేడన్నాడే పెనిమిట్లు ఐదుగురుండే
ఇప్పుడున్నవాడు కూడా నీకు భర్త కాదన్నాడే (2)
వివరంగా నా గుట్టంతా విప్పి నాకు చెప్పాడమ్మా (2)
ఆనాటి నుండి నేను ఆయన సాక్షినయ్యానమ్మా (2)
||యాకోబు||

నా గుట్టు విప్పినవాడు నీ గుట్టు విప్పుతాడు
ఏ తట్టు చూస్తున్నావో లోగుట్టు దాస్తున్నావో (2)
గుట్టు రట్టు కాకముందే తప్పులొప్పుకోవాలమ్మా (2)
తప్పకుండ యేసు ముందు తల వంచి మొక్కాలమ్మా (2)
||యాకోబు||


`
  const englishLyrics = `Yaakobu Baavi Kaada Yesayyanu Choosaanammaa
Endaa Vela Entho Alasi Ontarigaa Unnaadammaa (2)
Daapu Cheri Nannu Choosi Daahamani Adigaadammaa (2)
Nenichchu Neellu Neeku Ennadu Dappika Kaavannaade (2)
||Yaakobu||

Ayyaa Ne Samaraya Sthreeni- Meeremo Yoodulaaye
Meeku Maaku Enaadainaa – Saangathyamu Lekapaaye (2)
Nenichchu Neellu Meeru Elaa Puchchukuntaarayyaa (2)
Chedutaku Emi Ledu Naaketlu Isthaavayyaa (2)
||Yaakobu||

Ainaa Neellu Naaku Immani Nenadigaane
Neellu Neeku Isthaagaani Nee Bharthanu Rammannaade (2)
Ayyaa Ne Ontaridaanni Naakevvaru Lerannaane (2)
Lopemi Eruganattu Loguttu Daachinaane (2)
||Yaakobu||

Neeku Bhartha Ledannaave Penimitlu Aidugurunde
Ippudunnavaadu Koodaa Neeku Bhartha Kaadannaade (2)
Vivaramgaa Naa Guttanthaa Vippi Naaku Cheppaadammaa (2)
Aanaati Nundi Nenu Aayana Saakshinayyaanammaa (2)
||Yaakobu||

Naa Guttu Vippinavaadu Nee Guttu Vipputhaadu
Ae Thattu Choosthunnaavo Loguttu Daasthunnaavo (2)
Guttu Rattu Kaakamunde Thappuloppukovaalammaa (2)
Thappakunda Yesu Mundu Thala Vanchi Mokkaalammaa (2)
||Yaakobu||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Yaakobu Baavi Kaada."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Yaakobu Baavi Kaada."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
