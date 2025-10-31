import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Manche Leni Naa Paina."
}

export default function SongPage() {
  const teluguTitle = "మంచే లేని నా పైన"
  const englishTitle = "Manche Leni Naa Paina."
  const teluguLyrics = `
మంచే లేని నా పైన ఎంతో ప్రేమ చూపావు (2)
ఆదియంత మైనవాడవు – మానవుని రూపమెత్తావు (2)
పరలోకమును విడచి దిగి వచ్చినావు భువికి (2)
ఎంతగా .. ఎంతగా.. ఎంతగా స్తుతులు పాడినా
యేసు నీ ఋణము తీరునా (2)
|| మంచే లేని||

లోకాలన్నీ ఏలే రారాజు వైన నీవు
సామాన్యుల ఇంట నీ కాలు పెట్టినావు (2)
నీదెంత దీన మనస్సు – నా కెంత ఘనత యేసు (2)
ఎంతగా .. ఎంతగా.. ఎంతగా స్తుతులు పాడినా
యేసు నీ ఋణము తీరునా (2)
|| మంచే లేని||

చీకటిలో కూర్చున్న నా స్థితిని చూచి నీవు
వేకువ వెలుగు వంటి దర్శనము నిచ్చినావు (2)
నీ సాటిలేని త్యాగం – నా పాలి గొప్ప భాగ్యం (2)
ఎంతగా .. ఎంతగా.. ఎంతగా స్తుతులు పాడినా
యేసు నీ ఋణము తీరునా (2)
|| మంచే లేని||



`
  const englishLyrics = `
Manche Leni Naa Paina Entho Prema Choopaavu (2)
Aadiyantha Mainavaadavu – Maanavuni Roopametthaavu (2)
Paralokamunu Vidachi Digi Vachchinaavu Bhuviki (2)
Enthagaa.. Enthagaa.. Enthagaa Sthuthulu Paadinaa
Yesu Nee Runamu Theerunaa (2)
||Manche Leni||

Lokaalanni Aele Raaraajuvaina Neevu
Saamaanyula Inta Nee Kaalu Pettinaavu (2)
Needentha Deena Manassu – Naakentha Ghanatha Yesu (2)
Enthagaa.. Enthagaa.. Enthagaa Sthuthulu Paadinaa
Yesu Nee Runamu Theerunaa (2)
||Manche Leni||

Cheekatilo Koorchunna Naa Sthithini Choosi Neevu
Vekuva Velugu Vanti Darshanamu Nichchinaavu (2)
Nee Saatileni Thyaagam – Naa Paali Goppa Bhaagyam (2)
Enthagaa.. Enthagaa.. Enthagaa Sthuthulu Paadinaa
Yesu Nee Runamu Theerunaa (2)
||Manche Leni||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Manche Leni Naa Paina."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Manche Leni Naa Paina."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
