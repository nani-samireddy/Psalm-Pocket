import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Gurthundipoye Ee Kshanaalalo."
}

export default function SongPage() {
  const teluguTitle = "గుర్తుండిపోయే ఈ క్షణాలలో"
  const englishTitle = "Gurthundipoye Ee Kshanaalalo."
  const teluguLyrics = `గుర్తుండిపోయే ఈ క్షణాలలో
ప్రతి గుండె నిండా ఆనందమే
ఘనమైన ఈ వివాహ వేడుక
చేసావు మాకు తీపి జ్ఞాపిక
దేవా నీకు వందనం (4)
చిన్ని మొగ్గలా లేత సిగ్గులా
చిరునవ్వుల ఈ నవ వధువు
నింగి చుక్కలా కాంతి రేఖలా
సుందరుడు ఈ నవ వరుడు (2)
దేవా నీ సన్నిధిలో నిలిచిన ఈ జంటను (2)
దీవించు.. నూరేళ్ళూ.. చల్లగా ఉండాలని
దీవించు.. నూరేళ్ళూ.. నిండుగా ఉండాలని
||గుర్తుండిపోయే||

నీ బాటలో నీ మాటలో
సాగనీ అనురాగమై
నీ ధ్యాసలో నీ ఊసులో
ఎదగనీ అనుబంధమై (2)
దేవా నీ సన్నిధిలో నిలిచిన ఈ జంటను (2)
దీవించు.. నూరేళ్ళూ.. చల్లగా ఉండాలని
దీవించు.. నూరేళ్ళూ.. నిండుగా ఉండాలని
||గుర్తుండిపోయే||


`
  const englishLyrics = `Gurthundipoye Ee Kshanaalalo
Prathi Gunde Nindaa Aanandame
Ghanamaina Ee Vivaaha Veduka
Chesaavu Maaku Theepi Gnaapika
Devaa Neeku Vandanam (4)
Chinni Moggalaa Letha Siggulaa
Chirunavvula Ee Nava Vadhuvu
Ningi Chukkalaa Kaanthi Rekhalaa
Sundarudu Ee Nava Varudu (2)
Devaa Nee Sannidhilo Nilichina Ee Jantanu (2)
Deevinchu… Noorellu… Challagaa Undaalani
Deevinchu… Noorellu… Nindugaa Undaalani
||Gurthundipoye||

Nee Baatalo Nee Maatalo
Saaganee Anuraagamai
Nee Dhyaasalo Nee Oosulo
Edaganee Anubandhamai (2)
Devaa Nee Sannidhilo Nilichina Ee Jantanu (2)
Deevinchu… Noorellu… Challagaa Undaalani
Deevinchu… Noorellu… Nindugaa Undaalani
||Gurthundipoye||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Gurthundipoye Ee Kshanaalalo."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Gurthundipoye Ee Kshanaalalo."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
