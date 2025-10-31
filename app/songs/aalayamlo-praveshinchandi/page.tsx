import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Aalayamlo Praveshinchandi."
}

export default function SongPage() {
  const teluguTitle = "ఆలయంలో ప్రవేశించండి"
  const englishTitle = "Aalayamlo Praveshinchandi."
  const teluguLyrics = `ఆలయంలో ప్రవేశించండి అందరు
స్వాగతం సుస్వాగతం యేసు నామంలో
మీ బ్రతుకులో పాపమా కలతలా
మీ హృదయంలో బాధలా కన్నీరా
మీ కన్నీరంతా తుడిచి వేయు రాజు యేసు కోసం
||ఆలయంలో||

దీక్ష స్వభావంతో ధ్యాన స్వభావమై
వెదికే వారికంతా కనబడు దీపము
యేసు రాజు మాటలే వినుట ధన్యము
వినుట వలన విశ్వాసం అధికమధికమై
ఆత్మలో దాహము తీరెను రారండి
ఆనందమానందం హల్లెలూయా
||ఆలయంలో||

ప్రభు యేసు మాటలే పెదవిలో మాటలై
జీవ వృక్షంబుగా ఫలియించాలని
పెదవితో పలికెదం మంచి మాటలే
హృదయమంతా యేసు ప్రభుని ప్రేమ మాటలై
నింపెదం నిండెదం కోరెదం పొందెదం
ఆనందమానందం హల్లెలూయా
||ఆలయంలో||


`
  const englishLyrics = `Aalayamlo Praveshinchandi Andaru
Swaagatham Suswaagatham Yesu Naamamlo
Mee Brathukulo Paapamaa Kalathalaa
Mee Hrudayamlo Baadhalaa Kanneeraa
Mee Kanneeranthaa Thudichi Veyu Raaju Yesu Kosam
||Aalayamlo||

Deeksha Swabhaavamtho Dhyaana Swabhaavamai
Vedike Vaarikanthaa Kanabadu Deepamu
Yesu Raaju Maatale Vinuta Dhanyamu
Vinuta Valana Vishwaasam Adhikamadhikamai
Aathmalo Daahamu Theerenu Raarandi
Aanandamaanandam Hallelooyaa
||Aalayamlo||

Prabhu Yesu Maatale Pedavilo Maatalai
Jeeva Vrukshambugaa Phaliyinchaalani
Pedavitho Palikedam Manchi Maatale
Hrudayamanthaa Yesu Prabhuni Prema Maatalai
Nimpedam Nindedam Koredam Pondedam
Aanandamaanandam Hallelooyaa
||Aalayamlo||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Aalayamlo Praveshinchandi."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Aalayamlo Praveshinchandi."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
