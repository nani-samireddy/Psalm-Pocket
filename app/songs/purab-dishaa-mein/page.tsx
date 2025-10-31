import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Purab Dishaa Mein."
}

export default function SongPage() {
  const teluguTitle = "పూరబ్ దిశా మే"
  const englishTitle = "Purab Dishaa Mein."
  const teluguLyrics = `పూరబ్ దిశా మే చమ్కా ఏక్ తారా
జగ్ సారా రోషన్ హువా
భక్తో కె సాగర్ దేఖే తో ఉస్కో
ఖుషియాయే ఝూమ్ ఉఁటే (2)
హల్లెలూయా హల్లెలూయా హల్లెలూయా
హల్లెలూయా హల్లెలూయా హల్లెలూయా (2)
బేతలెహెమ్ మే జబ్ జియా యా
ఈశు జో జనమ్ లియా
ఆకాష్ మే దూర్ చమ్కా తో సారా
ఆలం భీ రోషన్ హువా (2)
||పూరబ్||

పండిత్ పూజారి ఏక్ సాత్ మిల్ కర్
గుడియా కే అందర్ చలే
ప్రభూ కి దర్శన్ పాతే హీ అప్నే
సర్ కో ఝుకాకే ఖడే (2)
||పూరబ్||

మసీహా కే పావన్ చరనో మే ఆకర్
భక్తో నే ఐసా కియా
ధన్ దౌ-లత్ ఔర్ అప్నా సబ్ కుచ్
ప్రభు కో నిచ్చావర్ కియా (2)
||పూరబ్||


`
  const englishLyrics = `Purab Dishaa Mein Chamkaa Ek Thaaraa
Jag Saaraa Roshan Huaa
Bhakthon Ke Saagar Dekhe Tho Usko
Khushiyaaye Jhoom Ute (2)
Hallelujah Hallelujah Hallelujah
Hallelujah Hallelujah Hallelujah (2)
Bethelehem Mein Jab Jiyaa Ya
Ishu Jo Janam Liyaa
Aakaash Mein Door Chamkaa Tho Saaraa
Aalam Bhi Roshan Huaa (2)
||Purab||

Pandith Pujaari Ek Saath Mil Kar
Gudiyaa Ke Andar Chale
Prabhu Ki Darshan Paathe Hee Apne
Sar Ko Jhukaake Khade (2)
||Purab||

Maseehaa Ke Paavan Charano Mein Aakar
Bhaktho Ne Aisaa Kiyaa
Dhan Dou-lath Aur Apnaa Sab Kuch
Prabhu Ko Nichhaavar Kiyaa (2)
||Purab||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Purab Dishaa Mein."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Purab Dishaa Mein."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
