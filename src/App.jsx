
function App() {

  const listNav = ["Anasayfa", "Hakkımda", "Projeler"];
  const projeler = [
    { isim: "Kurs Sitesi Şablonu", açıklama: "Modern tasarıma sahip, responsive bir kurs platformu şablonu", link: "https://github.com/GkayCode/Course-Website-Template", resim: "Project1.png" },
    { isim: "E-Ticaret Sitesi Şablonu", açıklama: "Ürün listeleme ve modern kullanıcı arayüzüne sahip e-ticaret sitesi tasarımı.", link: "https://github.com/GkayCode/E-ticaret-Template-1", resim: "Project2.png" },
    { isim: "Oyun Sitesi Şablonu", açıklama: "Oyun içeriklerine uygun tasarlanmış modern ve karanlık temalı website şablonu.", link: "https://github.com/GkayCode/Crack-Oyun-Website", resim: "Project3.png" },
  ]

  return (
    <>

      {/* Navbar */}
      <nav className="bg-gradient-to-r from-cyan-500 to-blue-500 ">
        <div className="flex items-center justify-around">
          <div>
            <h1><a href="/"><img src="/Gkay.png" alt="" width={100} /></a></h1>
          </div>

          <ul className="flex gap-20" >
            {listNav.map((l) => (
              <li><a href="/">{l}</a></li>
            ))}
          </ul>
        </div>
      </nav>

      <div className="m-[10vw]">
        <div className="flex flex-col justify-center items-center">
          <div className="baslik text-center">
            <h1 className="text-6xl w-[30%] m-auto mb-10">Merhaba ben Gkay</h1>
            <p className="w-[70%] m-auto mt-3 text-xl mb-5">Portfolio sayfama hoşgeldiniz.Bu sayfada kendimden bahsedeceğim ve geliştirmiş olduğum ufak projelerden bahsedeceğim.Aslında net bir proje geliştirmedim hep kavramak amaçlı projeler yaptım ama böyle giderek daha iyi projelere çıkaracağım.</p>
          </div>
          <div className="flex gap-10 mt-5">
            <button className="px-7 py-2 bg-gradient-to-r from-fuchsia-600 to-pink-600 rounded-md"><a href="#projeler">Projeler</a></button>
            <button className="px-7 py-2 bg-gradient-to-r from-fuchsia-600 to-pink-600 rounded-md"><a href="#hakkimda-bol">Hakkımda</a></button>
          </div>
        </div>
      </div>

      <div className="m-[10vw]" id="hakkimda-bol">
        <div className=" mx-auto bg-gradient-to-r from-slate-900 to-slate-700 text-[#EEEEEE] p-15 rounded-3xl shadow-2xl border border-zinc-800">

          <div className="hakkimda text-center">
            <h1 className="mb-8 text-4xl font-bold tracking-wide">
              Ben Kimim?
            </h1>

            <p className="text-left leading-8 text-[1em] text-zinc-300">
              Ben Gökay. 17 yaşındayım ve 11. sınıf öğrencisiyim.
              Bahçecik Mesleki ve Teknik Anadolu Lisesi’nde Bilişim Teknolojileri
              bölümünde eğitim görüyorum. Gelecekte yazılım mühendisi olmak ve kendi
              şirketimi kurmak istiyorum. Kuracağım şirketin adının “Gkay” olacağını düşünüyorum.

              <br /><br />

              İleride bir yazılım şirketi kurup bir futbol kulübüne yatırım yapmayı
              hedefliyorum. Hangi kulüp olacağına henüz karar vermedim ancak aklımdan
              geçen takım Sivasspor. Çünkü Sivaslıyım ve bununla gurur duyuyorum.

              <br /><br />

              Yıllardır futbolu takip ediyor, futbol oyunlarını ise çok sık oynuyorum.
              Özellikle Football Manager ve FIFA serileri favorim. Büyük bir uygulama
              geliştirme düşüncem var fakat henüz tam olarak karar verebilmiş değilim.
              Çünkü aklımda çok fazla fikir var ve çoğunun daha önce yapıldığını düşünüyorum.
              Açıkçası tek başıma başarabilir miyim bazen emin olamıyorum.

              <br /><br />

              Şu an çok düzenli bir hayat yaşadığımı söyleyemem fakat zamanla her şeyin
              yerine oturacağına inanıyorum. Kendimi geliştirmem, özellikle de hitabet
              yeteneğimi ilerletmem gerektiğini düşünüyorum. Daha önce küçük projeler
              geliştirdim ve aktif olarak kullandığım bir GitHub hesabım da mevcut.
              Hayallerim ve hedeflerim için çalışmaya devam edeceğim.

              <br /><br />

              Çevremde bana gerçekten bir şey katabilecek insanların çok fazla olduğunu
              düşünmüyorum ama umarım bir gün karşıma bana yeni şeyler öğretebilecek
              insanlar çıkar.

              <br /><br />

              Futbol dünyasında örnek aldığım kişilerden biri Guy Roux.
              Kendisi Auxerre takımını tam 45 yıl çalıştırmış inanılmaz bir teknik direktör.
              Guy Roux’dan önce Auxerre sıradan bir mahalle takımı gibiydi.
              Eğer bir gün bir futbol kulübünün sahibi olursam, ben de onun gibi iz bırakmak isterim.

              <br /><br />

              Futbolu gerçekten çok seviyorum. Taraftar grupları, takımların renkleri,
              atmosfer, stadyumlar, kupalar ve maçların heyecanı bana çok özel hissettiriyor.
              Bu yaz oynanacak Dünya Kupası’nı da büyük bir heyecanla bekliyorum.

              <br /><br />

              Özellikle 2010 Dünya Kupası’nı çok merak ediyorum. YouTube’da birkaç maçını
              ve atılan golleri izledim; gerçekten harika bir turnuva olmuş.
              2009 doğumlu olduğum için maalesef canlı izleme şansım olmadı.

              <br /><br />

              Ben bir Sivasspor taraftarıyım. Hem memleketimin takımı olduğu için hem de
              renklerinde Türk bayrağının renklerini taşıdığı için destekliyorum.
              Bence herkes doğduğu şehrin takımına destek vermeli.

              <br /><br />

              Geçtiğimiz sezon, yani 2024-2025 sezonunda küme düşmemiz bizi çok üzdü.
              Oysa Sivasspor, bir dönem ligin en zorlu deplasmanlarından biri olarak görülüyordu.
              Umarım en kısa sürede yeniden Süper Lig’e döneriz.

              <br /><br />

              Bu yazıyı yazdığım an saat 00.23 ve tarih 14 Mayıs 2026.
              Bugün İngilizce konuşma sınavım var ama hâlâ çalışmadım.
              Yine de çalışacağım.

              <br /><br />

              Bazen çok fazla stres yaptığımı düşünüyorum. Hatta bazı anlarda kendimi
              kontrol etmekte zorlanıyorum; ne söylediğimi bile fark etmeyebiliyorum.
              Kendimi biraz farklı biri olarak görüyorum ve sanırım çoğu insan da böyle düşünüyordur.

              <br /><br />

              Buraya kadar okuyan herkese teşekkür ederim.

              <br /><br />

              Saygılar, sevgiler ve mutlu günler.
            </p>
          </div>
        </div>
      </div>

      <div className="projeler m-[10vw]" id="projeler">
        {/* Başlık */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-[#EEEEEE]">
            Projelerim
          </h1>

          <p className="text-zinc-400 mt-4 text-lg">
            Geliştirdiğim bazı web projeleri ve tasarımlar
          </p>
        </div>

        {/* Projeler Grid */}
        <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-10">

          {/* Kart 1 */}

          {projeler.map((p) => (
            <div className="kutu bg-[#111111] border border-zinc-800 rounded-3xl overflow-hidden shadow-xl hover:scale-105 transition-all duration-300">

              <a
                target="_blank"
                rel="noopener noreferrer"
                href={p.link}
              >
                <img
                  src={p.resim}
                  alt="Kurs Sitesi Şablonu"
                  className="w-full h-[240px] object-cover"
                />
              </a>

              <div className="p-6 text-center">
                <h1 className="text-2xl font-bold text-[#EEEEEE]">
                  {p.isim}
                </h1>

                <p className="text-zinc-400 mt-3 leading-7">
                  {p.açıklama}
                </p>

                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  href={p.link}
                  className="inline-block mt-6 bg-gradient-to-r from-emerald-500 to-emerald-900 px-6 py-2 rounded-xl font-semibold hover:bg-gradient-to-r hover:from-blue-800 to-indigo-900 transition-all hover:delay-400"
                >
                  GitHub’da Gör
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Alt Yazı */}
        <div className="text-center mt-24">
          <h1 className="text-2xl font-semibold text-[#EEEEEE]">
            Daha fazla projem bulunuyor
          </h1>

          <p className="text-zinc-400 mt-4 leading-7">
            Bazı teknik nedenlerden dolayı tüm projelerimi burada paylaşamadım.
            Daha fazla projeme GitHub hesabım üzerinden ulaşabilirsiniz.
          </p>

          <a
            href="https://github.com/GkayCode"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-6 bg-gradient-to-r from-lime-400 to-lime-500 px-8 py-3 rounded-2xl font-bold hover:bg-zinc-300 transition"
          >
            GitHub Profilim
          </a>
        </div>
      </div>

    </>
  )
}

export default App
