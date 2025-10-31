import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Kruthagnathatho Sthuthi Paadeda."
}

export default function SongPage() {
  const teluguTitle = "కృతజ్ఞతతో స్తుతి పాడెద"
  const englishTitle = "Kruthagnathatho Sthuthi Paadeda."
  const teluguLyrics = `కృతజ్ఞతతో స్తుతి పాడెద
నా యేసు నాథా
నాకై నీవు చేసిన మేళ్లకై
కోటి కోటి కృతజ్ఞతలు (2)
అర్హతే లేని నాపై నీదు
ప్రేమ చూపిన కృపామయా (2)
నా ఊహలకంటెను అధికముగా
దయచేయు ప్రేమామయా (2)
||కృతజ్ఞతతో||

నిజ రక్షకుడు యేసు క్రీస్తని
విశ్వసించెద అను నిత్యము (2)
నీ పాద సేవలో బ్రతుకుటకై
నీ వరము ప్రసాదించుము
నీ పాద సేవలో బ్రతుకుటకై
వరములతో అభిషేకించు
||కృతజ్ఞతతో||


`
  const englishLyrics = `Kruthangnathatho Sthuthi Paadeda
Naa Yesu Naathaa
Naakai Neevu Chesina Mellakai
Koti Koti Kruthagnathalu (2)
Arhathe Leni Naapai Needu
Prema Choopina Krupaamayaa (2)
Naa Oohalakantenu Adhikamugaa
Dayacheyu Premaamayaa (2)
||Kruthagnathatho||

Nija Rakshakudu Yesu Kreesthani
Vishwasincheda Anu Nithyamu (2)
Nee Paada Sevalo Brathukutakai
Nee Varamu Prasaadinchumu
Nee Paada Sevalo Brathukutakai
Varamulatho Abhishekinchu
||Kruthagnathatho||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Kruthagnathatho Sthuthi Paadeda."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Kruthagnathatho Sthuthi Paadeda."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
