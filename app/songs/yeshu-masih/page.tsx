import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Yeshu Masih."
}

export default function SongPage() {
  const teluguTitle = "యేషు మసీహ్"
  const englishTitle = "Yeshu Masih."
  const teluguLyrics = `యేషు మసీహ్
తేరే జైసా హై కోయి నహీ
తేరే చరణో మే ఝుకే ఆస్మాన్
ఔర్ మహిమా గాయే జమీన్ (2)
హమ్ గాయే హో-స్సనా
తూ రాజావో కా హై రాజా
తేరీ మహిమా హోవే సదా
తూ హై ప్రభు, హమారా ఖుదా (2)
ప్యారే పితా
తూనే హమ్ సే కిత్నా ప్యార్ కియా
హమే పాపోన్ సే చుడానే కో
అప్నే బేటే కో కుర్బాన్ కియా (2)
హమ్ గాయే హో-స్సనా
తూ రాజావో కా హై రాజా
తేరీ మహిమా హోవే సదా
తూ హై ప్రభు, హమారా ఖుదా (4)

`
  const englishLyrics = `Yeshu Masih
There Jaisa Hai Koi Nahi
There Charano Me Jhuke Aasmaan
Aur Mahimaa Gaaye Zameen (2)
Hum Gaaye Ho-ssanaa
Thu Raajaaon Ka Hai Raajaa
Theri Mahimaa Howe Sadaa
Thu Hai Prabhu, Hamaaraa Khudaa (2)
Pyaare Pithaa
Thune Hum Se Kithnaa Pyaar Kiyaa
Humein Paapon Se Chudaane Ko
Apne Bete Ko Kurbaan Kiyaa (2)
Hum Gaaye Ho-ssanaa
Thu Raajaaon Ka Hai Raajaa
Theri Mahimaa Howe Sadaa
Thu Hai Prabhu, Hamaaraa Khudaa (4)

`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Yeshu Masih."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Yeshu Masih."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
