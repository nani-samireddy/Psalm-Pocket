import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Vendi Bangaarala Kanna."
}

export default function SongPage() {
  const teluguTitle = "వెండి బంగారాల కన్న"
  const englishTitle = "Vendi Bangaarala Kanna."
  const teluguLyrics = `
వెండి బంగారాల కన్న మిన్న అయినది
యేసు ప్రేమ – నా యేసు ప్రేమ (2)
లోక జ్ఞానమునకు మించిన ప్రేమ (2)
లోకస్థులు ఎవ్వరు చూపలేని ప్రేమ (2)
||వెండి||

లోకమునకు వెలుగైన ప్రేమ
లోకమును వెలిగించిన ప్రేమ (2)
లోకులకై కరిగిపోయిన ప్రేమ
లోకాన్ని జయించిన ప్రేమ (2)
యేసు ప్రేమా – శాశ్వత ప్రేమా (2)
హల్లెలూయా మహదానందమే (2)
||వెండి||

ఏ స్థితికైనా చాలిన ప్రేమ
నీ పరిస్థితిని మార్చగల ప్రేమ (2)
నీకు బదులు మరణించిన ప్రేమ
చిర జీవము నీకొసగిన ప్రేమ (2)
యేసు ప్రేమా – శాశ్వత ప్రేమా (2)
హల్లెలూయా మహదానందమే (2)
||వెండి||



`
  const englishLyrics = `
Vendi Bangaaraala Kanna Minna Ainadi
Yesu Prema – Naa Yesu Prema (2)
Loka Gnaanamunaku Minchina Prema (2)
Lokasthulu Evvaru Choopaleni Prema (2)
||Vendi||

Lokamunaku Velugaina Prema
Lokamunu Veliginchina Prema (2)
Lokulakai Karigipoyina Prema
Lokaanni Jayinchin Prema (2)
Yesu Premaa – Shaashwatha Premaa (2)
Hallelooyaa Mahadaanandame (2)
||Vendi||

Ae Sthithikainaa Chaalina Prema
Nee Paristhithini Maarchagala Prema (2)
Neeku Badulu Maraninchina Prema
Chira Jeevamu Neekosagina Prema (2)
Yesu Premaa – Shaashwatha Premaa (2)
Hallelooyaa Mahadaanandame (2)
||Vendi||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Vendi Bangaarala Kanna."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Vendi Bangaarala Kanna."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
