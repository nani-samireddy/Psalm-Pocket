import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Parishuddhudaa Naa Yesayyaa."
}

export default function SongPage() {
  const teluguTitle = "పరిశుద్ధుడా నా యేసయ్యా"
  const englishTitle = "Parishuddhudaa Naa Yesayyaa."
  const teluguLyrics = `
పరిశుద్ధుడా నా యేసయ్యా – నిన్నే స్తోత్రింతును
మహోన్నతుడా నా తండ్రి – నిన్నే ఘనపరతును
ప్రభువా పూజార్హుడా – మహిమ సంపన్నుడా
యెహోవా విమోచకూడా – ఆశ్రయ దుర్గమా (2)
అభిషిక్తుడా ఆరాధ్యుడా – నిన్నే ప్రేమింతును
పదివేలలో అతిసుందరుడా – నీలోనే హర్షింతునూ
రాజా నా సర్వమా – నీకే స్తుతికీర్తనా
నీతో సహవాసము – నిత్యం సంతోషమే (2)
||పరిశుద్ధుడా||



`
  const englishLyrics = `
Parishuddhudaa Naa Yesayyaa – Ninne Sthothrinthunu
Mahonnathudaa Naa Thandri – Ninne Ghanaparathunu
Prabhuvaa Poojaarhudaa – Mahima Sampannudaa
Yehovaa Vimochakudaa – Aashraya Durgamaa (2)
Abhishikthudaa Aaraadhyudaa – Ninne Preminthunu
Padi Velalo Athi Sundarudaa – Neelone Harshinthunu
Raajaa Naa Sarvamaa – Neeke Sthuthi Keerthanaa
Neetho Sahavaasamu – Nithyam Santhoshame (2)
||Parishuddhudaa||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Parishuddhudaa Naa Yesayyaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Parishuddhudaa Naa Yesayyaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
