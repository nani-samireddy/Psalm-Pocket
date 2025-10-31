import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Nee Krupa Leni Kshanamu."
}

export default function SongPage() {
  const teluguTitle = "నీ కృప లేని క్షణము"
  const englishTitle = "Nee Krupa Leni Kshanamu."
  const teluguLyrics = `యేసయ్యా నీ కృప నాకు చాలయ్యా
నీ కృప లేనిదే నే బ్రతుకలేనయ్యా
నీ కృప లేని క్షణము – నీ దయ లేని క్షణము
నేనూహించలేను యేసయ్యా (2)
యేసయ్యా నీ కృప నాకు చాలయ్యా
నీ కృప లేనిదే నేనుండలేనయ్యా (2)
||నీ కృప||

మహిమను విడిచి మహిలోకి దిగి వచ్చి
మార్గముగా మారి మనిషిగా మార్చావు
మహిని నీవు మాధుర్యముగా మార్చి
మాదిరి చూపి మరో రూపమిచ్చావు (2)
మహిమలో నేను మహిమను పొంద
మహిమగా మార్చింది నీ కృప (2)
||యేసయ్యా||


`
  const englishLyrics = `
Nee Krupa Leni Kshanamu – Nee Daya Leni Kshanamu
Nenoohinchalenu Yesayyaa (2)
Yesayyaa Nee Krupa Naaku Chaalayyaa
Nee Krupa Lenide Nenundalenayyaa (2)
||Nee Krupa||

Mahimanu Vidichi Mahiloki Digi Vachchi
Maargamugaa Maari Manishiga Maarchaavu
Mahine Neevu Maadhuryamugaa Maarchi
Maadiri Choopi Maro Roopamichchaavu (2)
Mahimalo Nenu Mahimanu Ponda
Mahimagaa Maarchindi Nee Krupa (2)
||Yesayyaa||

Aagnala Maargamuna Aashrayamunu Ichchi
Aapathkaalamuna Aadukonnaavu
Aathmeeyulatho Aanandimpa Chesi
Aananda Thailamutho Abhishekinchaavu (2)
Aasha Theera Aaraadhana Chese
Adrushtamichchindi Nee Krupa (2)
||Yesayyaa||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Nee Krupa Leni Kshanamu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Nee Krupa Leni Kshanamu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
