import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Prabhuvaa Ninu Keerthinchutaku."
}

export default function SongPage() {
  const teluguTitle = "ప్రభువా నిను కీర్తించుటకు"
  const englishTitle = "Prabhuvaa Ninu Keerthinchutaku."
  const teluguLyrics = `ఎంతగ నిను కీర్తించినను – ఏమేమి అర్పించినను (2)
నీ ఋణము నే తీర్చగలనా
తగిన కానుక నీకు అర్పింపగలనా (2)
ప్రభువా నిను కీర్తించుటకు వేనోళ్లు చాలునా
దేవా నీకు అర్పించుటకు పొట్టేళ్లు చాలునా (2)
ఎంతగ నిను కీర్తించినను – యేమేమి అర్పించినను (2)
నీ ఋణము నే తీర్చగలనా
తగిన కానుక నీకు అర్పించగలనా (2)
||ప్రభువా||

కుడి ఎడమవైపుకు విస్తరింపజేసి
నా గుడారమునే విశాల పరచి (2)
ఇంతగ నను హెచ్చించుటకు
నే తగుదునా… నే తగుదునా…
వింతగ నను దీవించుటకు
నేనర్హుడనా… నేనర్హుడనా…
||ప్రభువా||

నీ నోటి మాట నా ఊటగ నుంచి
నా జీవితమునే నీ సాక్షిగ నిలిపి (2)
ఇంతగ నను వాడుకొనుటకు
నే తగుదునా… నే తగుదునా…
వింతగ నను హెచ్చించుటకు
నేనర్హుడనా… నేనర్హుడనా…
||ప్రభువా||



`
  const englishLyrics = `
Enthaga Ninu Keerthinchinanu
Aememi Arpinchinanu (2)
Nee Runamu Ne Theerchagalanaa
Thagina Kaanuka Neeku Arpinchagalanaa (2)
Prabhuvaa Ninu Keerthinchutaku Venollu Chaalunaa
Devaa Neeku Arpinchutaku Potteellu Chaalunaa (2)
Enthaga Ninu Keerthinchinanu – Aememi Arpinchinanu (2)
Nee Runamu Ne Theerchagalanaa
Thagina Kaanuka Neeku Arpimpagalanaa (2)
Kudi Edama Vaipuku Vistharimpajesi
Naa Gudaaramune Vishaala Parachi (2)
Inthaga Nanu Hechchinchutaku
Ne Thagudunaa… Ne Thagudunaa…
Vinthaga Nanu Deevinchutaku
Nenarhudanaa… Nenarhudanaa…
||Prabhuvaa||

Nee Noti Maata Naa Ootaga Nunchi
Naa Jeevithamune Nee Saakshiga Nilipi (2)
Inthaga Nanu Vaadukonutaku
Ne Thagudunaa… Ne Thagudunaa…
Vinthaga Nanu Hechchinchutaku
Nenarhudanaa… Nenarhudanaa…
||Prabhuvaa||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Prabhuvaa Ninu Keerthinchutaku."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Prabhuvaa Ninu Keerthinchutaku."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
