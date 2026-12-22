# Terra
Интерактивный атлас Земли, адаптированный для мобильных браузеров. Приложение работает без аккаунтов и сервера. Сохранённые места находятся только в localStorage браузера. Встроенная спутниковая текстура обеспечивает работу без стороннего сервера изображений.

## Credits
- NASA Scientific Visualization Studio, Blue Marble — спутниковая мозаика MODIS / GSFC: https://science.nasa.gov/svs/blue-marble-a-seamless-image-mosaic-of-the-earth-wms/
- Glass Morphism v1.0.2, MIT, Sasivisvan and contributors: https://github.com/Sasivisvan/Glass-Morphism (commit a07c37778bf92de1adb1bbef06086bc5ecead3b9). Оригинальные JS и CSS локально. Лицензия: LICENSE-glass.txt.
- Сведения о местах — UNESCO World Heritage Centre, https://whc.unesco.org/en/list/ ; ссылки на объекты находятся внутри проекта.
- Глобус орфографический; координаты и расстояния приблизительные. Ночной режим — художественная симуляция, не актуальный снимок NASA.

## Terra 2.0
Новый интерфейс, фотореалистичные иллюстрации мест (сгенерированы ИИ, не фотографии), игра с 8 вопросами, режимы «Угадай место» и «Угадай страну», подсказки и локальный рекорд. Спутниковая карта NASA по-прежнему используется для глобуса и переключаемого спутникового вида. Карточки иллюстраций и фон хранятся локально в atlas.webp.

## Terra 2.1 — HD-фотографии
Вместо атласа иллюстраций используются отдельные реальные фотографии Wikimedia Commons и композиция NASA Blue Marble 2002. Изображения уменьшены до 1536–2000 пикселей по ширине и закодированы в WebP; CSS обрезает их в карточках. В описании места доступно открытие полного HD-файла.

### Авторы и лицензии
- Сарыарка — Saken Dildakhmet (Dildakhmet), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), [оригинал](https://commons.wikimedia.org/wiki/File:Sunset_in_Korgalzhyn_Nature_Reserve.jpg).
- Петра — Davidchocron, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), [оригинал](https://commons.wikimedia.org/wiki/File:Petra,_Jordan_-The_Treasury.JPG).
- Каппадокия — Alejandro Mantecon Guillén, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), [оригинал](https://commons.wikimedia.org/wiki/File:Hot_air_balloons_over_Goreme.jpg).
- Тингведлир — Gerd Eichmann, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), [оригинал](https://commons.wikimedia.org/wiki/File:Thingvellir-60-Loegberg-2018-gje.jpg).
- Стамбул — CyberDiscovery, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), [оригинал](https://commons.wikimedia.org/wiki/File:Ayasofya_in_sunset.jpg).
- Мачу-Пикчу — Pierre André Leclercq, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), [оригинал](https://commons.wikimedia.org/wiki/File:Haunya_Picchu_(Machu_Picchu)_P%C3%A9rou_(2).jpg).
- Йеллоустон — David L. Sifry, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/), [оригинал](https://commons.wikimedia.org/wiki/File:Yellowstone_Grand_Prismatic.jpg).
- Игуасу — Mariordo (Mario Roberto Durán Ortiz), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), [оригинал](https://commons.wikimedia.org/wiki/File:Iguazu_Falls_Panorama_2009.jpg).
- Большой Барьерный риф — LBM1948, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), [оригинал](https://commons.wikimedia.org/wiki/File:La_Gran_Barrera_2.jpg).
- Халонг — lumoplank, [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/), [оригинал](https://commons.wikimedia.org/wiki/File:Ha_Long_Bay_-_Halong1419.jpg).
- Намиб — Josep M. Gracia, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), [оригинал](https://commons.wikimedia.org/wiki/File:SOS_-_Dead_Vlei_clay_pan_and_dunes,_Sossusvlei,_Namibia,_2007.jpg).
- Земля (Blue Marble 2002) — NASA / Reto Stöckli, Robert Simmon, [Public domain (US)](https://commons.wikimedia.org/wiki/Template:PD-USGov-NASA), [оригинал](https://commons.wikimedia.org/wiki/File:Earth_Western_Hemisphere_2002.png).

## Terra 2.2 — адаптивная атмосфера и автоматическая оптимизация
Палитры фотографий рассчитаны заранее и применяются к фону сайта, карточке выбранного места, окну описания и панели игры. Светлые акценты подобраны для читаемости на тёмном фоне. Переключатель экономии удалён: теперь интенсивность стеклянных эффектов и разрешение глобуса зависят от устройства, освещение статичное, отрисовка глобуса выполняется по запросу и приостанавливается вне видимой области, в скрытой вкладке и при открытом диалоге. Карточки загружают адаптивные 960-пиксельные копии тех же фотографий (лицензии перечислены выше), полные HD-фото сохранены. Фотографии кэшируются при просмотре; для офлайн-доступа ко всем фото их необходимо предварительно загрузить.

## Terra 2.3 — о сайте
Раздел «Настройки» заменён информационным разделом «О сайте». В нём описаны назначение Terra, используемые технологии, источники фотографий и спутниковой карты, а также локальное хранение избранного и прогресса. Кнопка массового сброса избранного удалена; отдельные места по-прежнему можно добавлять и удалять обычным сердечком.
