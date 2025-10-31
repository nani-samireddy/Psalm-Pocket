import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Yesayyaa Naa Hrudayaabhilaasha."
}

export default function SongPage() {
  const teluguTitle = "యేసయ్యా నా హృదయాభిలాష"
  const englishTitle = "Yesayyaa Naa Hrudayaabhilaasha."
  const teluguLyrics = `
యేసయ్యా నా హృదయాభిలాష నీవేనయ్యా
మెస్సయ్యా నా తీయని తలంపులు నీవేనయ్యా (2)
పగలు మేఘ స్తంభమై రాత్రి అగ్ని స్తంభమై
నా పితరులను ఆవరించి ఆదరించిన మహనీయుడవు (2)
పూజనీయుడా నీతి సూర్యుడా
నిత్యము నా కనుల మెదలుచున్నవాడా
||యేసయ్యా||

ఆత్మీయ పోరాటాలలో శత్రువు తంత్రాలన్నిటిలో
మెలకువ కలిగి ఎదిరించుటకు శక్తితో నింపిన షాలేము రాజా (2)
విజయశీలుడా పరిశుద్ధాత్ముడా
నిత్యము నాలోనే నిలచియున్నవాడా
||యేసయ్యా||



`
  const englishLyrics = `
Yesayyaa Naa Hrudayaabhilaasha Neevenayyaa
Messayyaa Naa Theeyani Thalampulu Neevenayyaa (2)
Pagalu Megha Sthambhamai Raathri Agni Sthambhamai
Naa Pitharulanu Aavarinchi Aadarinchina Mahaneeyudavu (2)
Poojaneeyudaa Neethi Sooryudaa
Nithyamu Naa Kanula Medaluchunnavaadaa
||Yesayyaa||

Aathmeeya Poraataalalo Shathruvu Thanthraalannitilo
Melakuva Kaligi Edirinchutaku Shakthitho Nimpina Shaalemu Raajaa (2)
Vijaysheeludaa Parishuddhaathmudaa
Nithyamu Naalone Nilachiyunnavaadaa
||Yesayyaa||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Yesayyaa Naa Hrudayaabhilaasha."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Yesayyaa Naa Hrudayaabhilaasha."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
