// ============================================
// ФАЙЛ: yandex-map.js
// ОПИСАНИЕ: Интеграция Яндекс Карт для сайта ведущего
// ============================================

let myMap;

function initYandexMap() {
    const mapElement = document.getElementById('yandexMap');
    if (!mapElement) return;
    
    // Координаты офиса (Москва, Тверская, 15)
    const officeLocation = [55.7654, 37.6078]; // Центр Москвы, район Пушкинской
    
    myMap = new ymaps.Map('yandexMap', {
        center: officeLocation,
        zoom: 16,
        controls: [
            'zoomControl',
            'fullscreenControl',
            'geolocationControl',
            'searchControl'
        ]
    });
    
    const placemark = new ymaps.Placemark(officeLocation, {
        balloonContent: `
            <div style="padding: 10px; max-width: 220px;">
                <h3 style="margin: 0 0 10px; color: #C41E3A; font-size: 18px;">🎤 Виктория Батьковна</h3>
                <p style="margin: 8px 0;"><strong>📍 Адрес:</strong> ул. Тверская, д. 15, оф. 305</p>
                <p style="margin: 8px 0;"><strong>🚇 Метро:</strong> Пушкинская, Тверская</p>
                <p style="margin: 8px 0;"><strong>⏰ Часы:</strong> 10:00 - 22:00</p>
                <p style="margin: 8px 0;"><strong>📞 Телефон:</strong> +7 (961) 207-92-20</p>
            </div>
        `,
        hintContent: '🎤 Артемий Веселов - офис'
    }, {
        preset: 'islands#icon',
        iconColor: '#C41E3A'
    });
    
    myMap.geoObjects.add(placemark);
    
    setTimeout(() => {
        placemark.balloon.open();
    }, 1000);
}

ymaps.ready(initYandexMap);