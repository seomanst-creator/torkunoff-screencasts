// scenes/all_49_scenes.js
// Замените SHEETS_URL на ссылку вашего файла Torkunoff_Screencasts_Block1.xlsx в Google Sheets

const SHEETS_URL = 'https://docs.google.com/spreadsheets/d/YOUR_SHEET_ID/edit';

const SCENES = [
  {
    "id": "N02",
    "block": 1,
    "title": "Звонок ИИ",
    "mode": "mobile",
    "url": "https://yandex.ru/search/?text=%D0%AF%D0%BD%D0%B4%D0%B5%D0%BA%D1%81+%D0%90%D0%BB%D0%B8%D1%81%D0%B0+%D0%B0%D0%B3%D0%B5%D0%BD%D1%82+%D0%94%D0%B5%D0%B9%D1%81%D1%82%D0%B2%D1%83%D0%B9+%D0%B7%D0%B2%D0%BE%D0%BD%D0%BA%D0%B8",
    "note": "Также запишите вкладку N02_Звонок_ИИ из Excel/Google Sheets",
    "actions": [
      {
        "type": "pause",
        "ms": 1200
      },
      {
        "type": "scroll",
        "y": 350
      },
      {
        "type": "pause",
        "ms": 1500
      }
    ]
  },
  {
    "id": "N03",
    "block": 1,
    "title": "Бюджет на категорию",
    "mode": "desktop_vertical",
    "url": "SHEETS_URL#N03_Бюджет",
    "note": "Вставьте ссылку на загруженный Torkunoff_Screencasts_Block1.xlsx в Google Sheets",
    "actions": [
      {
        "type": "pause",
        "ms": 1500
      },
      {
        "type": "move",
        "x": 360,
        "y": 260
      },
      {
        "type": "pause",
        "ms": 1500
      }
    ]
  },
  {
    "id": "N08",
    "block": 1,
    "title": "Брендовый трафик",
    "mode": "desktop_vertical",
    "url": "SHEETS_URL#N08_Бренд_трафик",
    "note": "Вкладка N08_Бренд_трафик в Google Sheets",
    "actions": [
      {
        "type": "pause",
        "ms": 1500
      },
      {
        "type": "scroll",
        "y": 300
      },
      {
        "type": "pause",
        "ms": 1500
      }
    ]
  },
  {
    "id": "N12",
    "block": 1,
    "title": "Оптовая партия",
    "mode": "desktop_vertical",
    "url": "SHEETS_URL#N12_Опт_партия",
    "note": "Вкладка N12_Опт_партия в Google Sheets",
    "actions": [
      {
        "type": "pause",
        "ms": 1500
      },
      {
        "type": "move",
        "x": 520,
        "y": 280
      },
      {
        "type": "pause",
        "ms": 1500
      }
    ]
  },
  {
    "id": "N29",
    "block": 1,
    "title": "Битые ссылки после редизайна",
    "mode": "desktop_vertical",
    "url": "SHEETS_URL#N29_Редизайн_404",
    "note": "Вкладка N29_Редизайн_404 в Google Sheets",
    "actions": [
      {
        "type": "pause",
        "ms": 1500
      },
      {
        "type": "scroll",
        "y": 400
      },
      {
        "type": "pause",
        "ms": 1500
      }
    ]
  },
  {
    "id": "N32",
    "block": 1,
    "title": "В Метрике нет целей",
    "mode": "desktop_vertical",
    "url": "SHEETS_URL#N32_Нет_целей",
    "note": "Вкладка N32_Нет_целей в Google Sheets или реальная Метрика (--headed)",
    "actions": [
      {
        "type": "pause",
        "ms": 1500
      },
      {
        "type": "move",
        "x": 420,
        "y": 300
      },
      {
        "type": "pause",
        "ms": 1500
      }
    ]
  },
  {
    "id": "N35",
    "block": 1,
    "title": "Инфотрафик вместо коммерции",
    "mode": "desktop_vertical",
    "url": "SHEETS_URL#N35_Инфотрафик",
    "note": "Вкладка N35_Инфотрафик в Google Sheets",
    "actions": [
      {
        "type": "pause",
        "ms": 1500
      },
      {
        "type": "scroll",
        "y": 300
      },
      {
        "type": "pause",
        "ms": 1500
      }
    ]
  },
  {
    "id": "N38",
    "block": 1,
    "title": "Смена подрядчика",
    "mode": "desktop_vertical",
    "url": "https://who.is/",
    "note": "WHOIS + вкладка N38_Смена_подрядчика в Google Sheets",
    "actions": [
      {
        "type": "pause",
        "ms": 1200
      },
      {
        "type": "move",
        "x": 360,
        "y": 240
      },
      {
        "type": "pause",
        "ms": 1200
      }
    ]
  },
  {
    "id": "N42",
    "block": 1,
    "title": "Дешёвое SEO за 15 000 ₽",
    "mode": "desktop_vertical",
    "url": "SHEETS_URL#N42_SEO_15000",
    "note": "Вкладка N42_SEO_15000 в Google Sheets",
    "actions": [
      {
        "type": "pause",
        "ms": 1500
      },
      {
        "type": "scroll",
        "y": 420
      },
      {
        "type": "pause",
        "ms": 1500
      }
    ]
  },
  {
    "id": "N05",
    "block": 2,
    "title": "Ссылка и рекомендация",
    "mode": "mobile",
    "url": "https://alice.yandex.ru/",
    "note": "Запустите с --headed, введите промпт про фиксатор и запишите ответ",
    "actions": [
      {
        "type": "pause",
        "ms": 2000
      },
      {
        "type": "scroll",
        "y": 300
      },
      {
        "type": "pause",
        "ms": 1500
      }
    ]
  },
  {
    "id": "N09",
    "block": 2,
    "title": "Ответ на 1 звезду",
    "mode": "mobile",
    "url": "https://yandex.ru/maps/?text=%D0%B0%D0%B2%D1%82%D0%BE%D1%81%D0%B5%D1%80%D0%B2%D0%B8%D1%81+%D0%9C%D0%BE%D1%81%D0%BA%D0%B2%D0%B0",
    "actions": [
      {
        "type": "pause",
        "ms": 1800
      },
      {
        "type": "scroll",
        "y": 500
      },
      {
        "type": "pause",
        "ms": 1500
      }
    ]
  },
  {
    "id": "N11",
    "block": 2,
    "title": "Профиль в ChatGPT",
    "mode": "mobile",
    "url": "https://www.google.com/search?q=OpenAI+Businesses+in+ChatGPT+official",
    "actions": [
      {
        "type": "pause",
        "ms": 1500
      },
      {
        "type": "scroll",
        "y": 400
      },
      {
        "type": "pause",
        "ms": 1500
      }
    ]
  },
  {
    "id": "N16",
    "block": 2,
    "title": "Свежесть отзывов",
    "mode": "mobile",
    "url": "https://yandex.ru/maps/?text=%D1%80%D0%B5%D0%BC%D0%BE%D0%BD%D1%82+%D0%BE%D0%BA%D0%BE%D0%BD",
    "actions": [
      {
        "type": "pause",
        "ms": 1800
      },
      {
        "type": "scroll",
        "y": 450
      },
      {
        "type": "pause",
        "ms": 1500
      }
    ]
  },
  {
    "id": "N19",
    "block": 2,
    "title": "ИИ-выжимка вместо сайта",
    "mode": "mobile",
    "url": "https://yandex.ru/search/?text=%D1%81%D0%BA%D0%BE%D0%BB%D1%8C%D0%BA%D0%BE+%D1%81%D0%BE%D1%85%D0%BD%D0%B5%D1%82+%D0%B3%D1%80%D1%83%D0%BD%D1%82%D0%BE%D0%B2%D0%BA%D0%B0",
    "actions": [
      {
        "type": "pause",
        "ms": 1800
      },
      {
        "type": "scroll",
        "y": 350
      },
      {
        "type": "pause",
        "ms": 1500
      }
    ]
  },
  {
    "id": "N28",
    "block": 2,
    "title": "Праздничные часы",
    "mode": "mobile",
    "url": "https://yandex.ru/maps/?text=%D1%81%D1%82%D1%80%D0%BE%D0%B8%D1%82%D0%B5%D0%BB%D1%8C%D0%BD%D1%8B%D0%B9+%D0%BC%D0%B0%D0%B3%D0%B0%D0%B7%D0%B8%D0%BD",
    "actions": [
      {
        "type": "pause",
        "ms": 1800
      },
      {
        "type": "scroll",
        "y": 350
      },
      {
        "type": "pause",
        "ms": 1500
      }
    ]
  },
  {
    "id": "N33",
    "block": 2,
    "title": "Мы vs Конкурент",
    "mode": "mobile",
    "url": "https://yandex.ru/search/?text=%D1%87%D1%82%D0%BE+%D0%BB%D1%83%D1%87%D1%88%D0%B5+Karcher+%D0%B8%D0%BB%D0%B8+Bosch+%D0%BC%D0%BE%D0%B9%D0%BA%D0%B0",
    "actions": [
      {
        "type": "pause",
        "ms": 1500
      },
      {
        "type": "scroll",
        "y": 500
      },
      {
        "type": "pause",
        "ms": 1500
      }
    ]
  },
  {
    "id": "N06",
    "block": 3,
    "title": "Купить undefined",
    "mode": "mobile",
    "url": "https://www.google.com/search?q=intitle:%22%D0%BA%D1%83%D0%BF%D0%B8%D1%82%D1%8C+undefined%22",
    "actions": [
      {
        "type": "pause",
        "ms": 1500
      },
      {
        "type": "scroll",
        "y": 400
      },
      {
        "type": "pause",
        "ms": 1500
      }
    ]
  },
  {
    "id": "N07",
    "block": 3,
    "title": "Подарок к пятнице",
    "mode": "mobile",
    "url": "https://yandex.ru/search/?text=%D0%BA%D1%83%D0%BF%D0%B8%D1%82%D1%8C+%D0%BF%D0%BE%D0%B4%D0%B0%D1%80%D0%BE%D1%87%D0%BD%D1%8B%D0%B9+%D0%BD%D0%B0%D0%B1%D0%BE%D1%80+%D0%B4%D0%BE%D1%81%D1%82%D0%B0%D0%B2%D0%BA%D0%B0+%D0%9C%D0%BE%D1%81%D0%BA%D0%B2%D0%B0",
    "actions": [
      {
        "type": "pause",
        "ms": 1500
      },
      {
        "type": "scroll",
        "y": 500
      },
      {
        "type": "pause",
        "ms": 1500
      }
    ]
  },
  {
    "id": "N13",
    "block": 3,
    "title": "Снятый с производства товар",
    "mode": "mobile",
    "url": "https://www.google.com/search?q=%D0%BA%D1%83%D0%BF%D0%B8%D1%82%D1%8C+%D1%82%D0%B5%D0%BB%D0%B5%D0%B2%D0%B8%D0%B7%D0%BE%D1%80+samsung+ue32j4000",
    "actions": [
      {
        "type": "pause",
        "ms": 1500
      },
      {
        "type": "scroll",
        "y": 400
      },
      {
        "type": "pause",
        "ms": 1500
      }
    ]
  },
  {
    "id": "N15",
    "block": 3,
    "title": "Три цвета — три дубля",
    "mode": "mobile",
    "url": "https://yandex.ru/search/?text=%D0%BA%D1%83%D0%BF%D0%B8%D1%82%D1%8C+%D0%B4%D0%B8%D0%B2%D0%B0%D0%BD+%D1%81%D0%B5%D1%80%D1%8B%D0%B9+%D1%81%D0%B8%D0%BD%D0%B8%D0%B9+%D0%B1%D0%B5%D0%B6%D0%B5%D0%B2%D1%8B%D0%B9",
    "actions": [
      {
        "type": "pause",
        "ms": 1500
      },
      {
        "type": "scroll",
        "y": 450
      },
      {
        "type": "pause",
        "ms": 1500
      }
    ]
  },
  {
    "id": "N17",
    "block": 3,
    "title": "Цена по запросу в B2B",
    "mode": "mobile",
    "url": "https://yandex.ru/search/?text=%22%D1%86%D0%B5%D0%BD%D0%B0+%D0%BF%D0%BE+%D0%B7%D0%B0%D0%BF%D1%80%D0%BE%D1%81%D1%83%22+%D0%BF%D1%80%D0%BE%D0%BC%D1%8B%D1%88%D0%BB%D0%B5%D0%BD%D0%BD%D0%BE%D0%B5+%D0%BE%D0%B1%D0%BE%D1%80%D1%83%D0%B4%D0%BE%D0%B2%D0%B0%D0%BD%D0%B8%D0%B5",
    "actions": [
      {
        "type": "pause",
        "ms": 1500
      },
      {
        "type": "scroll",
        "y": 450
      },
      {
        "type": "pause",
        "ms": 1500
      }
    ]
  },
  {
    "id": "N18",
    "block": 3,
    "title": "Пустой фильтр в каталоге",
    "mode": "mobile",
    "url": "https://yandex.ru/search/?text=%D0%B8%D0%BD%D1%82%D0%B5%D1%80%D0%BD%D0%B5%D1%82+%D0%BC%D0%B0%D0%B3%D0%B0%D0%B7%D0%B8%D0%BD+%D0%BC%D0%B5%D0%B1%D0%B5%D0%BB%D0%B8+%D0%BA%D0%B0%D1%82%D0%B0%D0%BB%D0%BE%D0%B3+%D1%84%D0%B8%D0%BB%D1%8C%D1%82%D1%80",
    "actions": [
      {
        "type": "pause",
        "ms": 1500
      },
      {
        "type": "scroll",
        "y": 500
      },
      {
        "type": "pause",
        "ms": 1500
      }
    ]
  },
  {
    "id": "N21",
    "block": 3,
    "title": "Заголовок H1 Главная",
    "mode": "mobile",
    "url": "https://www.google.com/search?q=intitle:%22%D0%94%D0%BE%D0%B1%D1%80%D0%BE+%D0%BF%D0%BE%D0%B6%D0%B0%D0%BB%D0%BE%D0%B2%D0%B0%D1%82%D1%8C+%D0%BD%D0%B0+%D0%BD%D0%B0%D1%88+%D1%81%D0%B0%D0%B9%D1%82%22",
    "actions": [
      {
        "type": "pause",
        "ms": 1500
      },
      {
        "type": "scroll",
        "y": 400
      },
      {
        "type": "pause",
        "ms": 1500
      }
    ]
  },
  {
    "id": "N22",
    "block": 3,
    "title": "Фото со стока на О компании",
    "mode": "mobile",
    "url": "https://yandex.ru/search/?text=%22%D0%9D%D0%B0%D1%88%D0%B0+%D0%BA%D0%BE%D0%BC%D0%B0%D0%BD%D0%B4%D0%B0%22+%22%D0%9E+%D0%BA%D0%BE%D0%BC%D0%BF%D0%B0%D0%BD%D0%B8%D0%B8%22+%D1%81%D1%82%D1%80%D0%BE%D0%B8%D1%82%D0%B5%D0%BB%D1%8C%D1%81%D1%82%D0%B2%D0%BE",
    "actions": [
      {
        "type": "pause",
        "ms": 1500
      },
      {
        "type": "scroll",
        "y": 450
      },
      {
        "type": "pause",
        "ms": 1500
      }
    ]
  },
  {
    "id": "N24",
    "block": 3,
    "title": "Региональные поддомены-пустышки",
    "mode": "mobile",
    "url": "https://yandex.ru/search/?text=inurl:kazan.+%D0%BA%D1%83%D0%BF%D0%B8%D1%82%D1%8C+%D0%BE%D0%BF%D1%82%D0%BE%D0%BC",
    "actions": [
      {
        "type": "pause",
        "ms": 1500
      },
      {
        "type": "scroll",
        "y": 400
      },
      {
        "type": "pause",
        "ms": 1500
      }
    ]
  },
  {
    "id": "N25",
    "block": 3,
    "title": "Скрытая доставка в корзине",
    "mode": "mobile",
    "url": "https://yandex.ru/search/?text=%D0%BA%D1%83%D0%BF%D0%B8%D1%82%D1%8C+%D1%81%D1%82%D1%80%D0%BE%D0%B9%D0%BC%D0%B0%D1%82%D0%B5%D1%80%D0%B8%D0%B0%D0%BB%D1%8B+%D0%B8%D0%BD%D1%82%D0%B5%D1%80%D0%BD%D0%B5%D1%82+%D0%BC%D0%B0%D0%B3%D0%B0%D0%B7%D0%B8%D0%BD",
    "actions": [
      {
        "type": "pause",
        "ms": 1500
      },
      {
        "type": "scroll",
        "y": 500
      },
      {
        "type": "pause",
        "ms": 1500
      }
    ]
  },
  {
    "id": "N26",
    "block": 3,
    "title": "SEO-простыни внизу каталога",
    "mode": "mobile",
    "url": "https://yandex.ru/search/?text=%22%D0%BA%D1%83%D0%BF%D0%B8%D1%82%D1%8C+%D0%B4%D0%B8%D0%B2%D0%B0%D0%BD+%D0%BD%D0%B5%D0%B4%D0%BE%D1%80%D0%BE%D0%B3%D0%BE+%D0%9C%D0%BE%D1%81%D0%BA%D0%B2%D0%B0+%D1%86%D0%B5%D0%BD%D0%B0%22",
    "actions": [
      {
        "type": "pause",
        "ms": 1500
      },
      {
        "type": "scroll",
        "y": 1400
      },
      {
        "type": "pause",
        "ms": 1500
      }
    ]
  },
  {
    "id": "N27",
    "block": 3,
    "title": "Индивидуальный подход против ИИ",
    "mode": "mobile",
    "url": "https://yandex.ru/search/?text=%22%D0%B8%D0%BD%D0%B4%D0%B8%D0%B2%D0%B8%D0%B4%D1%83%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B9+%D0%BF%D0%BE%D0%B4%D1%85%D0%BE%D0%B4%22+%22%D0%B3%D0%B8%D0%B1%D0%BA%D0%B8%D0%B5+%D1%83%D1%81%D0%BB%D0%BE%D0%B2%D0%B8%D1%8F%22",
    "actions": [
      {
        "type": "pause",
        "ms": 1500
      },
      {
        "type": "scroll",
        "y": 450
      },
      {
        "type": "pause",
        "ms": 1500
      }
    ]
  },
  {
    "id": "N36",
    "block": 3,
    "title": "В наличии в коде, Нет на сайте",
    "mode": "mobile",
    "url": "https://www.google.com/search?q=%22%D0%92+%D0%BD%D0%B0%D0%BB%D0%B8%D1%87%D0%B8%D0%B8%22+%22%D0%9D%D0%B5%D1%82+%D0%B2+%D0%BD%D0%B0%D0%BB%D0%B8%D1%87%D0%B8%D0%B8%22+%D0%BA%D1%83%D0%BF%D0%B8%D1%82%D1%8C",
    "actions": [
      {
        "type": "pause",
        "ms": 1500
      },
      {
        "type": "scroll",
        "y": 400
      },
      {
        "type": "pause",
        "ms": 1500
      }
    ]
  },
  {
    "id": "N37",
    "block": 3,
    "title": "15 услуг на одном лендинге",
    "mode": "mobile",
    "url": "https://yandex.ru/search/?text=%D1%80%D0%B5%D0%BC%D0%BE%D0%BD%D1%82+%D0%BA%D0%B2%D0%B0%D1%80%D1%82%D0%B8%D1%80+%D1%8D%D0%BB%D0%B5%D0%BA%D1%82%D1%80%D0%B8%D0%BA%D0%B0+%D1%81%D0%B0%D0%BD%D1%82%D0%B5%D1%85%D0%BD%D0%B8%D0%BA%D0%B0",
    "actions": [
      {
        "type": "pause",
        "ms": 1200
      },
      {
        "type": "scroll",
        "y": 1200
      },
      {
        "type": "pause",
        "ms": 1500
      }
    ]
  },
  {
    "id": "N39",
    "block": 3,
    "title": "Ссылки на соцсети в шапке",
    "mode": "mobile",
    "url": "https://yandex.ru/search/?text=%D1%81%D1%82%D1%83%D0%B4%D0%B8%D1%8F+%D0%B4%D0%B8%D0%B7%D0%B0%D0%B9%D0%BD%D0%B0+%D0%B8%D0%BD%D1%82%D0%B5%D1%80%D1%8C%D0%B5%D1%80%D0%B0+%D0%9C%D0%BE%D1%81%D0%BA%D0%B2%D0%B0",
    "actions": [
      {
        "type": "pause",
        "ms": 1500
      },
      {
        "type": "move",
        "x": 320,
        "y": 60
      },
      {
        "type": "pause",
        "ms": 1500
      }
    ]
  },
  {
    "id": "N40",
    "block": 3,
    "title": "Калькулятор без цены",
    "mode": "mobile",
    "url": "https://yandex.ru/search/?text=%D1%80%D0%B0%D1%81%D1%81%D1%87%D0%B8%D1%82%D0%B0%D1%82%D1%8C+%D1%81%D1%82%D0%BE%D0%B8%D0%BC%D0%BE%D1%81%D1%82%D1%8C+%D0%BA%D1%83%D1%85%D0%BD%D0%B8+%D0%BE%D0%BD%D0%BB%D0%B0%D0%B9%D0%BD+%D0%BA%D0%B2%D0%B8%D0%B7",
    "actions": [
      {
        "type": "pause",
        "ms": 1500
      },
      {
        "type": "scroll",
        "y": 500
      },
      {
        "type": "pause",
        "ms": 1500
      }
    ]
  },
  {
    "id": "N41",
    "block": 3,
    "title": "Поиск по сайту не понимает опечатки",
    "mode": "mobile",
    "url": "https://yandex.ru/search/?text=%D0%B8%D0%BD%D1%82%D0%B5%D1%80%D0%BD%D0%B5%D1%82+%D0%BC%D0%B0%D0%B3%D0%B0%D0%B7%D0%B8%D0%BD+%D1%8D%D0%BB%D0%B5%D0%BA%D1%82%D1%80%D0%BE%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BC%D0%B5%D0%BD%D1%82%D0%BE%D0%B2",
    "actions": [
      {
        "type": "pause",
        "ms": 1500
      },
      {
        "type": "scroll",
        "y": 400
      },
      {
        "type": "pause",
        "ms": 1500
      }
    ]
  },
  {
    "id": "N43",
    "block": 3,
    "title": "Реквизиты спрятаны",
    "mode": "mobile",
    "url": "https://yandex.ru/search/?text=%22%40mail.ru%22+%22%D0%BA%D0%BE%D0%BD%D1%82%D0%B0%D0%BA%D1%82%D1%8B%22+%D1%80%D0%B5%D0%BC%D0%BE%D0%BD%D1%82",
    "actions": [
      {
        "type": "pause",
        "ms": 1500
      },
      {
        "type": "scroll",
        "y": 400
      },
      {
        "type": "pause",
        "ms": 1500
      }
    ]
  },
  {
    "id": "N44",
    "block": 3,
    "title": "Обязательная регистрация до покупки",
    "mode": "mobile",
    "url": "https://yandex.ru/search/?text=%D0%B8%D0%BD%D1%82%D0%B5%D1%80%D0%BD%D0%B5%D1%82+%D0%BC%D0%B0%D0%B3%D0%B0%D0%B7%D0%B8%D0%BD+%D0%BE%D1%84%D0%BE%D1%80%D0%BC%D0%BB%D0%B5%D0%BD%D0%B8%D0%B5+%D0%B7%D0%B0%D0%BA%D0%B0%D0%B7%D0%B0+%D1%80%D0%B5%D0%B3%D0%B8%D1%81%D1%82%D1%80%D0%B0%D1%86%D0%B8%D1%8F",
    "actions": [
      {
        "type": "pause",
        "ms": 1500
      },
      {
        "type": "scroll",
        "y": 400
      },
      {
        "type": "pause",
        "ms": 1500
      }
    ]
  },
  {
    "id": "N46",
    "block": 3,
    "title": "Мёртвый блог за 2022 год",
    "mode": "mobile",
    "url": "https://yandex.ru/search/?text=%22%D0%A1+%D0%9D%D0%BE%D0%B2%D1%8B%D0%BC+2022+%D0%B3%D0%BE%D0%B4%D0%BE%D0%BC%22+inurl:news",
    "actions": [
      {
        "type": "pause",
        "ms": 1500
      },
      {
        "type": "scroll",
        "y": 400
      },
      {
        "type": "pause",
        "ms": 1500
      }
    ]
  },
  {
    "id": "N47",
    "block": 3,
    "title": "Водяные знаки поперёк фото",
    "mode": "mobile",
    "url": "https://yandex.ru/images/search?text=%D0%BA%D0%B0%D1%82%D0%B0%D0%BB%D0%BE%D0%B3+%D0%BC%D0%B5%D0%B1%D0%B5%D0%BB%D0%B8+%D0%B2%D0%BE%D0%B4%D1%8F%D0%BD%D0%BE%D0%B9+%D0%B7%D0%BD%D0%B0%D0%BA+%D1%84%D0%BE%D1%82%D0%BE",
    "actions": [
      {
        "type": "pause",
        "ms": 1500
      },
      {
        "type": "scroll",
        "y": 450
      },
      {
        "type": "pause",
        "ms": 1500
      }
    ]
  },
  {
    "id": "N48",
    "block": 3,
    "title": "Сайт без HTTPS (Не защищено)",
    "mode": "mobile",
    "url": "https://expired.badssl.com/",
    "ignoreHTTPSErrors": false,
    "note": "Эталонная красная заглушка SSL для записи экрана",
    "actions": [
      {
        "type": "pause",
        "ms": 3000
      }
    ]
  },
  {
    "id": "N49",
    "block": 3,
    "title": "Бесполезный FAQ",
    "mode": "mobile",
    "url": "https://yandex.ru/search/?text=%22%D0%9F%D0%BE%D1%87%D0%B5%D0%BC%D1%83+%D1%81%D1%82%D0%BE%D0%B8%D1%82+%D0%B2%D1%8B%D0%B1%D1%80%D0%B0%D1%82%D1%8C+%D0%BD%D0%B0%D1%81%22+%22%D0%A7%D0%B0%D1%81%D1%82%D1%8B%D0%B5+%D0%B2%D0%BE%D0%BF%D1%80%D0%BE%D1%81%D1%8B%22",
    "actions": [
      {
        "type": "pause",
        "ms": 1500
      },
      {
        "type": "scroll",
        "y": 450
      },
      {
        "type": "pause",
        "ms": 1500
      }
    ]
  },
  {
    "id": "N04",
    "block": 4,
    "title": "Поиск детали по фото",
    "mode": "mobile",
    "url": "https://yandex.ru/images/",
    "note": "Дополнительно: 5 сек живой съёмки руками мебельной петли на телефон",
    "actions": [
      {
        "type": "pause",
        "ms": 2000
      }
    ]
  },
  {
    "id": "N10",
    "block": 4,
    "title": "Прайс в PDF",
    "mode": "mobile",
    "url": "https://www.google.com/search?q=%D0%BF%D1%80%D0%B0%D0%B9%D1%81+%D0%BB%D0%B8%D1%81%D1%82+filetype:pdf+%D1%81%D1%82%D1%80%D0%BE%D0%B8%D1%82%D0%B5%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5+%D0%BC%D0%B0%D1%82%D0%B5%D1%80%D0%B8%D0%B0%D0%BB%D1%8B",
    "actions": [
      {
        "type": "pause",
        "ms": 1500
      },
      {
        "type": "scroll",
        "y": 400
      },
      {
        "type": "pause",
        "ms": 1500
      }
    ]
  },
  {
    "id": "N14",
    "block": 4,
    "title": "Форма на 12 полей",
    "mode": "mobile",
    "url": "https://yandex.ru/search/?text=%D0%B7%D0%B0%D1%8F%D0%B2%D0%BA%D0%B0+%D0%BD%D0%B0+%D0%BB%D0%B8%D0%B7%D0%B8%D0%BD%D0%B3+%D0%BE%D0%B1%D0%BE%D1%80%D1%83%D0%B4%D0%BE%D0%B2%D0%B0%D0%BD%D0%B8%D1%8F+%D0%98%D0%9D%D0%9D+%D1%84%D0%BE%D1%80%D0%BC%D0%B0",
    "actions": [
      {
        "type": "pause",
        "ms": 1500
      },
      {
        "type": "scroll",
        "y": 900
      },
      {
        "type": "pause",
        "ms": 1500
      }
    ]
  },
  {
    "id": "N20",
    "block": 4,
    "title": "Скорость мобильной версии",
    "mode": "mobile",
    "url": "https://pagespeed.web.dev/",
    "throttle4G": true,
    "actions": [
      {
        "type": "pause",
        "ms": 2000
      },
      {
        "type": "move",
        "x": 195,
        "y": 240
      },
      {
        "type": "pause",
        "ms": 1500
      }
    ]
  },
  {
    "id": "N23",
    "block": 4,
    "title": "Три поп-апа на 3-й секунде",
    "mode": "mobile",
    "keepClutter": true,
    "url": "https://yandex.ru/search/?text=%D0%BA%D1%83%D0%BF%D0%B8%D1%82%D1%8C+%D0%BA%D1%83%D1%85%D0%BD%D1%8E+%D0%BD%D0%B0+%D0%B7%D0%B0%D0%BA%D0%B0%D0%B7+%D0%9C%D0%BE%D1%81%D0%BA%D0%B2%D0%B0",
    "actions": [
      {
        "type": "pause",
        "ms": 2000
      },
      {
        "type": "scroll",
        "y": 350
      },
      {
        "type": "pause",
        "ms": 1500
      }
    ]
  },
  {
    "id": "N30",
    "block": 4,
    "title": "Товар без живого обзора",
    "mode": "mobile",
    "url": "https://yandex.ru/search/?text=%D0%BA%D1%83%D0%BF%D0%B8%D1%82%D1%8C+%D1%81%D0%BC%D0%B5%D1%81%D0%B8%D1%82%D0%B5%D0%BB%D1%8C+%D0%B8%D0%BD%D1%82%D0%B5%D1%80%D0%BD%D0%B5%D1%82+%D0%BC%D0%B0%D0%B3%D0%B0%D0%B7%D0%B8%D0%BD",
    "note": "Дополнительно: 5-10 сек живой съёмки руками любого товара на телефон",
    "actions": [
      {
        "type": "pause",
        "ms": 1500
      },
      {
        "type": "scroll",
        "y": 450
      },
      {
        "type": "pause",
        "ms": 1500
      }
    ]
  },
  {
    "id": "N31",
    "block": 4,
    "title": "Телефон не кликается",
    "mode": "mobile",
    "url": "https://yandex.ru/search/?text=%D1%80%D0%B5%D0%BC%D0%BE%D0%BD%D1%82+%D1%82%D0%B5%D1%85%D0%BD%D0%B8%D0%BA%D0%B8+%D0%BA%D0%BE%D0%BD%D1%82%D0%B0%D0%BA%D1%82%D1%8B+%D1%82%D0%B5%D0%BB%D0%B5%D1%84%D0%BE%D0%BD",
    "actions": [
      {
        "type": "pause",
        "ms": 1500
      },
      {
        "type": "click",
        "x": 280,
        "y": 55
      },
      {
        "type": "click",
        "x": 280,
        "y": 55
      },
      {
        "type": "pause",
        "ms": 1200
      }
    ]
  },
  {
    "id": "N34",
    "block": 4,
    "title": "Ответ в мессенджере через 4 часа",
    "mode": "mobile",
    "url": "https://web.telegram.org/",
    "note": "Запустите с --headed и запишите тестовую переписку 10:15 -> 14:30",
    "actions": [
      {
        "type": "pause",
        "ms": 2500
      }
    ]
  },
  {
    "id": "N45",
    "block": 4,
    "title": "Конкуренты забирают бренд в Директе",
    "mode": "mobile",
    "url": "https://yandex.ru/",
    "actions": [
      {
        "type": "pause",
        "ms": 1500
      },
      {
        "type": "move",
        "x": 195,
        "y": 280
      },
      {
        "type": "pause",
        "ms": 1500
      }
    ]
  },
  {
    "id": "N50",
    "block": 4,
    "title": "30-секундный чек-лист директора",
    "mode": "mobile",
    "url": "https://torkunoff.ru/",
    "actions": [
      {
        "type": "pause",
        "ms": 1200
      },
      {
        "type": "scroll",
        "y": 600
      },
      {
        "type": "pause",
        "ms": 1200
      },
      {
        "type": "scroll",
        "y": 600
      },
      {
        "type": "pause",
        "ms": 1200
      }
    ]
  }
];

module.exports = { SCENES, SHEETS_URL };
