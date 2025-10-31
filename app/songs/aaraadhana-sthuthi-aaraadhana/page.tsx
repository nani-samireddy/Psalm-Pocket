import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Aaraadhana Sthuthi Aaraadhana."
}

export default function SongPage() {
  const teluguTitle = "ఆరాధన స్తుతి ఆరాధన"
  const englishTitle = "Aaraadhana Sthuthi Aaraadhana."
  const teluguLyrics = `ఆరాధన స్తుతి ఆరాధన (3)
నీవంటి వారు ఒక్కరును లేరు
నీవే అతి శ్రేష్టుడా
దూత గణములు నిత్యము కొలిచే
నీవే పరిశుద్దుడా
నిన్నా నేడు మారని
||ఆరాధన||

అబ్రహాము ఇస్సాకును
బలి ఇచ్చినారాధన
రాళ్ళతో చంపబడిన
స్తెఫను వలె ఆరాధన (2)
ఆరాధన స్తుతి ఆరాధన (2)
పదివేలలోన అతి సుందరుడా
నీకే ఆరాధన
ఇహ పరములోన ఆకాంక్షనీయుడా
నీకు సాటెవ్వరు
నిన్నా నేడు మారని
||ఆరాధన||

దానియేలు సింహపు బోనులో
చేసిన ఆరాధన
వీధులలో నాట్యమాడిన
దావీదు ఆరాధన (2)
ఆరాధన స్తుతి ఆరాధన (2)
నీవంటి వారు ఒక్కరును లేరు
నీవే అతి శ్రేష్టుడా
దూత గణములు నిత్యము కొలిచే
నీవే పరిశుద్దుడా
నిన్నా నేడు మారని
||ఆరాధన||


`
  const englishLyrics = `Aaraadhana Sthuthi Aaraadhana (3)
Neevanti Vaaru Okkarunu Leru
Neeve Athi Shreshtudaa
Dootha Ganamulu Nithyamu Koliche
Neeve Parishudhdhudaa
Ninnaa Nedu Maarani
||Aaraadhana||

Abrahaamu Issaakunu
Bali Ichchinaaraadhana
Raallatho Champabadina
Sthephanu Vale Aaraadhana (2)
Aaraadhana Sthuthi Aaraadhana (2)
Padivelalona Athi Sundarudaa
Neeke Aaraadhana
Iha Paramulona Aakaankshaneeyudaa
Neeku Saatevvaru
Ninnaa Nedu Maarani
||Aaraadhana||

Daaniyelu Simhapu Bonulo
Chesina Aaraadhana
Veedhulalo Naatyamaadina
Daavedu Aaraadhana (2)
Aaraadhana Sthuthi Aaraadhana (2)
Neevanti Vaaru Okkarunu Leru
Neeve Athi Shreshtudaa
Dootha Ganamulu Nithyamu Koliche
Neeve Parishudhdhudaa
Ninnaa Nedu Maarani
||Aaraadhana||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Aaraadhana Sthuthi Aaraadhana."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Aaraadhana Sthuthi Aaraadhana."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
