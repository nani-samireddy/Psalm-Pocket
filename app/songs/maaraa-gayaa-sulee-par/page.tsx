import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Maaraa Gayaa Sulee Par."
}

export default function SongPage() {
  const teluguTitle = "మారా గయా సులీ పర్"
  const englishTitle = "Maaraa Gayaa Sulee Par."
  const teluguLyrics = `మారా గయా సులీ పర్
మేరా యీషు మసీహ్ (2)
మేరా యీషు మసీహ్ (2)
మారా గయా సులీ పర్
మేరా యీషు మసీహ్ (2)
మేరా యీషు మసీహ్
||మారా||

యీషు సులీ చడా హై
మేరే గుణా కే ఖాతిర్ (2)
ఉస్నే దీ జాన్ అప్ నీ
మేరే గుణా కే ఖాతిర్ (2)
లాఖో మే ఏక్ హై వో
మేరా యీషు మసీహ్ (2)
||మారా||

మేరే గుణావో కా భోజ్
యీషు తూ నే లియా హై (2)
మేరే లియే సభీ దర్ద్
యీషు తూ నే సహా హై (2)
ఏక్ నామ్ అనోఖా హై వో
మేరా యీషు మసీహ్ (2)
||మారా||

యీషు తేరే లాహూ సే
ముజ్కో మిలీ హై ముక్తి (2)
పాపోన్ సే దూర్ కే రెహ్కర్
ముజ్కో మిలీ హై శాంతి (2)
ముక్తి కా దాతా హై వో
మేరా యీషు మసీహ్ (2)
||మారా||


`
  const englishLyrics = `Maaraa Gayaa Sulee Par
Meraa Yeeshu Masih (2)
Meraa Yeeshu Masih (2)
Maaraa Gayaa Sulee Par
Meraa Yeeshu Masih (4)
Meraa Yeeshu Masih
||Maaraa||

Yeeshu Sulee Chadaa Hai
Mere Ghunaa Ke Khaathir (2)
Usne Di Jaan Apni
Mere Ghunaa Ke Khaathir (2)
Laakho Mein Ek Hai Wo
Meraa Yeeshu Masih (2)
||Maaraa||

Mere Ghunaao Ka Bhoj
Yeeshu Thu Ne Liyaa Hai (2)
Mere Liye Sabhi Dhardh
Yeeshu Thu Ne Sahaa Hai (2)
Ek Naam Anokha Hai Wo
Meraa Yeeshu Masih (2)
||Maaraa||

Yeeshu There Lahoo Se
Mujhko Milee Hai Mukthi (2)
Paapon Se Dhoor Ke Rehkar
Mujhko Milee Hai Shaanthi (2)
Mukthi Kaa Dhaathaa Hai Wo
Meraa Yeeshu Masih (2)
||Maaraa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Maaraa Gayaa Sulee Par."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Maaraa Gayaa Sulee Par."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
