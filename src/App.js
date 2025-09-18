// React kütüphanesinden useState hook'unu alıyoruz
import React, { useState } from 'react';


// CSS dosyamızı içe aktarıyoruz (uygulama tasarımını buradan alıyor)
import './App.css';


// API istekleri için axios kütüphanesini kullanıyoruz
import axios from 'axios';


// App bileşenimiz (uygulamanın ana component'i)
function App() {
  // city -> inputtan girilen şehir adını tutacak state
  // setCity -> city değerini değiştiren fonksiyon
  const [city, setCity] = useState('');

  // weather -> API'den gelen hava durumu verisini saklayacak state
  // setWeather -> weather değerini değiştiren fonksiyon
  const [weather, setWeather] = useState(null);

  // loading -> API isteği sırasında "yükleniyor..." yazısını göstermek için state
  // setLoading -> loading değerini değiştiren fonksiyon
  const [loading, setLoading] = useState(false);

  // Hava durumu verisini API'den almak için fonksiyon
  const getWeatherData = async () => {
    // Eğer input boşsa kullanıcıya uyarı ver
    if (city === '') {
      alert("Lütfen bir şehir adı girin!");
      return; // Fonksiyondan çık
    }

    // API isteği başlamadan önce loading'i true yap
    setLoading(true);

    // OpenWeatherMap API key (kişisel şifremiz gibi)
    const apiKey = "38604b8fbe8b950b6f382862a35e5c59";

    try {
      // API’ye şehir adıyla istek atıyoruz
      // &units=metric → sıcaklığı °C olarak almak için
      // &lang=tr → açıklamaları Türkçe almak için
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=tr`
      );

      // Gelen veriyi weather state'ine kaydet
      setWeather(response.data);
    } catch (error) {
      // API çağrısı başarısız olursa hatayı console’a yaz
      console.error("API çağrı hatası:", error.message);

      // Kullanıcıya hata mesajı göster
      alert("Hava durumu verisi alınamadı. Şehir adını kontrol edin!");

      // Weather verisini sıfırla (null yap)
      setWeather(null);
    }

    // İstek bittikten sonra loading'i false yap
    setLoading(false);
  };

  // Ekrana çizilecek (render edilecek) JSX kodu
  return (
    <div className="App" style={{ textAlign: 'center', marginTop: '50px' }}>
      {/* Başlık */}
      <h1>Hava Durumu Uygulaması</h1>

      {/* Kullanıcının şehir adı yazacağı input kutusu */}
      <input
        type="text" // input tipi text
        placeholder="Şehir adı yazın" // kutuda görünen ipucu yazısı
        value={city} // city state’i input’a bağlandı
        onChange={(e) => setCity(e.target.value)} // input değişince city güncelleniyor
        style={{ padding: '10px', width: '200px', fontSize: '16px' }} // basit stiller
      />

      {/* Buton: Tıklandığında getWeatherData fonksiyonu çalışır */}
      <button
        onClick={getWeatherData} // tıklama olayını fonksiyona bağladık
        style={{ padding: '10px 20px', marginLeft: '10px', fontSize: '16px' }}
      >
        Getir
      </button>

      {/* Kullanıcının yazdığı şehir adını ekrana basıyoruz */}
      <p>Seçilen Şehir: {city}</p>

      {/* Eğer loading true ise ekranda 'Yükleniyor...' yazar */}
      {loading && <p>Yükleniyor...</p>}

      {/* Eğer weather doluysa (yani API’den veri geldiyse) ekrana bilgileri yazdır */}
      {weather && (
        <div style={{ marginTop: '20px' }}>
          {/* Şehir adı */}
          <h2>{weather.name} Hava Durumu</h2>
          {/* Sıcaklık bilgisi */}
          <p>Sıcaklık: {weather.main.temp} °C</p>
          {/* Hava durumu açıklaması */}
          <p>Durum: {weather.weather[0].description}</p>
        </div>
      )}
    </div>
  );
}

// App bileşenimizi dışa aktarıyoruz (index.js'te kullanabilmek için)
export default App;
