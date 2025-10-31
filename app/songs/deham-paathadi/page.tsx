import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Deham Paathadi."
}

export default function SongPage() {
  const teluguTitle = "దేహం పాతది"
  const englishTitle = "Deham Paathadi."
  const teluguLyrics = `దేహం పాతది – మనసు మలినమైనది
జీవం పాపిది – మార్గం తెలియనిది (2)
సర్వోన్నతుడా నిత్య నూతనుడా
నిత్య జీవనం కలిగించుమయ్యా
మరియా కన్న తనయా
||దేహం||

దాహంతో నువ్వు నీళ్ళను అడిగితే ఇవ్వకపోయానే
ఆకలిగొని నువ్వు రొట్టెను అడిగితే పెట్టకపోయానే
తల దాచుకునే ఆశ్రయమడిగితే పో అని అన్నానే
మానము కాచగ వస్త్రమునడిగితే లేదని అన్నానే
||సర్వోన్నతుడా||

తెలిసీ తెలియక చేసిన తప్పులు ఉన్నవి మన్నించు
తండ్రివి నీవే నా చేయిని నువ్వు పట్టి నడిపించు
వీడగ లేని సంసారమనే బంధం విడిపించు
నీపై మనసు నిలిచే విధమును నువ్వే నేర్పించు
||సర్వోన్నతుడా||


`
  const englishLyrics = `Deham Paathadi – Manasu Malinamainadi
Jeevam Paapidi – Maargam Theliyanidi (2)
Sarvonnathudaa Nithya Noothanudaa
Nithya Jeevanam Kaliginchumayyaa
Mariyaa Kanna Thanayaa
||Deham||

Daahamtho Nuvvu Neellanu Adigithe Ivvakapoyaane
Aakaligoni Nuvvu Rottenu Adigithe Pettakapoyaane
Thala Daachukune Aashrayamadigithe Po Ani Annaane
Maanamu Kaachaga Vasthramunadigithe
Ledani Annaane
||Sarvonnathudaa||

Thelisi Theliyaka Chesina Thappulu Unnavi Manninchu
Thandrivi Neeve Naa Cheyini Nuvvu Patti Nadipinchu
Veedaga Leni Samsaaramane Bandham Vidipinchu
Neepai Manasu Niliche Vidhamunu
Nuvve Nerpinchu
||Sarvonnathudaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Deham Paathadi."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Deham Paathadi."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
