# PRO: одежда

55 товаров: 10 ветровок (2 000–9 900 ₽, Nike, Adidas, Puma), 20 футболок (400–3 500 ₽, Nike, Mango, Levi’s), 10 джинсов (5 000–12 000 ₽, Zara, H&M, Levi’s), 15 пуховиков (15 000–40 000 ₽, Gant, Salomon, Tommy Hilfiger, Boss). Цены демонстрационные, различаются внутри категории. У каждой вещи отдельная настоящая фотография; источники в source/clothing-photo-selection.json.

На старте 54 подходящих товара и одна ветровка с действующей скидкой. Механика и ценовые группы сохранены. Перезагрузка сбрасывает состояние.

Открыть exports/delivery-discount-rubles.html без сети. Сборка: npm run build (Node.js 22+). Проверка: npm test (Playwright и Chrome).

Обновление 26 ноября 2026: перенесены тексты, шапка, шторки и редакторы из [Figma](https://www.figma.com/design/OaolVHaabrE8Nv9upVA0wD/?node-id=3625-131255). Кнопка «Не применять» отменяет черновик, «Применить» применяет скидку.

[Опубликованный прототип](https://serj20001.github.io/delivery-discount-clothing-prototype/rubles/#delivery). Проверка обновлённых экранов: `node qa/copy-review.mjs`.
