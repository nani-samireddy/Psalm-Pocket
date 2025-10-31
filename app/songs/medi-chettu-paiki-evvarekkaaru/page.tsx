import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Medi Chettu Paiki Evvarekkaaru."
}

export default function SongPage() {
  const teluguTitle = "మేడి చెట్టు పైకి ఎవ్వరెక్కారు"
  const englishTitle = "Medi Chettu Paiki Evvarekkaaru."
  const teluguLyrics = `
మేడి చెట్టు పైకి ఎవ్వరెక్కారు
మేడి చెట్టు పైకి ఎందుకెక్కారు (2)
మేడి చెట్టు పైకి జక్కయ్యెక్కాడు
యేసు ఎవరో చూడాలని చెట్టు ఎక్కాడు (2)
మేడి చెట్టు కింద ఎవ్వరాగారు
చెట్టు దిగిన జక్కయ్య ఏమి చేసాడు (2)
మేడి చెట్టు క్రింద రక్షకుడాగాడు
యేసును జక్కయ్యింట చేర్చుకున్నాడు (2)
ఓ.. ఓ.. ఓ తమ్ముడా
ఓ.. ఓ.. ఓ చెల్లెలా (2)
యేసుని నీవు చేర్చుకుంటావా
నీ హృదయములో స్థానమిస్తావా (2)
ఓ.. ఓ.. ఓ తమ్ముడా
ఓ.. ఓ.. ఓ చెల్లెలా (2)


`
  const englishLyrics = `
Medi Chettu Paiki Evvarekkaaru
Medi Chettu Paiki Endukekkaaru (2)
Medi Chettu Paiki Jakkayyekkaadu
Yesu Evaro Choodaalani Chettu Ekkaadu (2)
Medi Chettu Kinda Evvaraagaaru
Chettu Digina Jakkayya Emi Chesaadu (2)
Medi Chettu Krinda Rakshakudaagaadu
Yesunu Jakkayyinta Cherchukunnaadu (2)
O.. O.. O Thammudaa
O.. O.. O Chellelaa (2)
Yesuni Neevu Cherchukuntaavaa
Nee Hrudayamulo Sthaanamisthaavaa (2)
O.. O.. O Thammudaa
O.. O.. O Chellelaa (2)


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Medi Chettu Paiki Evvarekkaaru."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Medi Chettu Paiki Evvarekkaaru."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
