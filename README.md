# Компонент "Progress"
Компонент используется в мобильных web-приложениях для отображения прогресса выполнения задачи.
## Состояния
Компонент поддерживает три состояния:
**Normal** – Базовое состояние. Путём задания Value (0-100) можно управлять размером пути, отражающего прогресс.\
**Animated** – Cостояние, при котором блок начинает вращаться с заданным периодом по часовой стрелке.\
**Hidden** – Состояние, скрывающее блок со страницы.
## Технологии
- Vanilla JavaScript (ES6+ Classes, без библиотек и фреймворков)
- HTML5 (без шаблонизаторов)
- CSS3 (CSS Variables, Animations, Flexbox)
## Использование
Компонент является переиспользуемым. В данном приложении включен в демо для демонстрации. 
### [Деплой](<https://sofit-ta.github.io/test-progress/>)
Полный компонент хранится в папке /progress.
## API Компонента
```javascript
const progress = new Progress(container)

// Установить значение прогресса (0-100)
progress.setValue(60)

// Включить/выключить анимацию
progress.setAnimate(true)

// Скрыть/показать блок
progress.setHidden(false)
```
Возможно изменить параметры компонента через переменные css:
```
--progress-size: 160px;
--progress-color: #005BFF;
--progress-bg: #EFF3F6;
--bg-color: white; 
--progress-bar-width: 12px; 
--progress-animate-speed: 2s;
```



