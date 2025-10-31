import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Raajaa Nee Bhavanamulo."
}

export default function SongPage() {
  const teluguTitle = "రాజా నీ భవనములో"
  const englishTitle = "Raajaa Nee Bhavanamulo."
  const teluguLyrics = `
(యేసు) రాజా నీ భవనములో
రేయి పగలు వేచియుందు (2)
(నిన్ను) స్తుతించి ఆనందింతును
చింతలు మరచెదను (2)
||రాజా||

నా బలమా నా కోట
ఆరాధన నీకే (2)
నా దుర్గమా ఆశ్రయమా
ఆరాధన నీకే (2)
ఆరాధన ఆరాధన
అబ్బ తండ్రి నీకేనయ్యా
||రాజా||

అంతట నివసించు యెహోవా ఎలోహిం
ఆరాధన నీకే (2)
మా యొక్క నీతి యెహోవా సిద్కేను
ఆరాధన నీకే (2)
ఆరాధన ఆరాధన
అబ్బ తండ్రి నీకేనయ్యా
||రాజా||

పరిశుద్ధ పరచు యెహోవా మెక్కాని
ఆరాధన నీకే (2)
రూపించి దైవం యెహోవా హోషేను
ఆరాధన నీకే (2)
ఆరాధన ఆరాధన
అబ్బ తండ్రి నీకేనయ్యా
||రాజా||



`
  const englishLyrics = `
(Yesu) Raajaa Nee Bhavanamulo
Reyi Pagalu Vechiyundu (2)
(Ninnu) Sthuthinchi Aanandinthunu
Chinthalu Marachedanu (2)
||Raajaa||

Naa Balamaa Naa Kota
Aaraadhana Neeke (2)
Naa Durgamaa Aashrayamaa
Aaraadhana Neeke (2)
Aaraadhana Aaraadhana
Abba Thandri Neekenayyaa
||Raajaa||

Anthata Nivasinchu Yehovaa Elohim
Aaraadhana Neeke (2)
Maa Yokka Neethi Yehovaa Sidkenu
Aaraadhana Neeke (2)
Aaraadhana Aaraadhana
Abba Thandri Neekenayyaa
||Raajaa||

Parishuddha Parachu Yehovaa Mekkaani
Aaraadhana Neeke (2)
Roopinchi Daivam Yehovaa Hoshenu
Aaraadhana Neeke (2)
Aaraadhana Aaraadhana
Abba Thandri Neekenayyaa
||Raajaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Raajaa Nee Bhavanamulo."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Raajaa Nee Bhavanamulo."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
