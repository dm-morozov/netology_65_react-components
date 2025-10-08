// src/Calander.tsx

import React, { useMemo } from 'react';

// ===============================================
// 1. ТИПЫ ДАННЫХ (TYPESCRIPT INTERFACES)
// ===============================================

/**
 * Описывает структуру данных для одной ячейки (дня) в сетке календаря.
 */
interface CalendarDateItem {
    date: number;
    isCurrentMonth: boolean;
    isToday: boolean;
}

/**
 * Описывает пропсы, ожидаемые компонентом Calendar.
 */
interface CalendarProps {
    date: Date; // Объект Date, указывающий на текущую дату
}

/**
 * Описывает структуру данных, возвращаемую хуком useMemo.
 */
interface CalendarData {
    dayOfWeek: string;
    dayNum: number;
    monthGenitive: string;
    year: number;
    monthNominative: string;
    calendarData: CalendarDateItem[];
}


// ===============================================
// 2. КОНСТАНТЫ И ВСПОМОГАТЕЛЬНЫЕ ДАННЫЕ (РУССКИЙ ЯЗЫК)
// ===============================================

// Дни недели для заголовка таблицы
const DAYS_OF_WEEK: string[] = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

// Полные названия дней недели (для шапки календаря)
const WEEKDAYS_FULL: string[] = ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'];

// Месяцы в именительном падеже (для ui-datepicker-month)
const MONTHS_NOMINATIVE: string[] = [
    'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
    'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'
];

// Месяцы в родительном падеже (для ui-datepicker-material-month)
const MONTHS_GENITIVE: string[] = [
    'Января', 'Февраля', 'Марта', 'Апреля', 'Мая', 'Июня',
    'Июля', 'Августа', 'Сентября', 'Октября', 'Ноября', 'Декабря'
];

// ===============================================
// 3. ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ ДЛЯ КАЛЕНДАРЯ
// ===============================================

/**
 * Возвращает правильный индекс дня недели (0=Пн, 6=Вс)
 * @param date - Объект Date
 * @returns Индекс дня недели (0-6)
 */
const getDayIndex = (date: Date | { getDay: () => number }): number => {
    // Получаем день недели (0=Вс, 1=Пн, ..., 6=Сб)
    let day = date.getDay(); 
    // Преобразуем: Пн (1) -> 0, ..., Сб (6) -> 5, Вс (0) -> 6
    return (day === 0) ? 6 : day - 1; 
};

/**
 * Создает массив всех дат, необходимых для отображения месяца в календаре.
 * Включает дни предыдущего и следующего месяцев.
 * @param date - Текущая дата
 * @returns Массив объектов дат
 */
const getCalendarDates = (date: Date): CalendarDateItem[] => {
    const currentYear = date.getFullYear();
    const currentMonth = date.getMonth();

    // 1. Находим первое число текущего месяца
    const firstDayOfMonth = new Date(currentYear, currentMonth, 1);
    
    // 2. Определяем день недели, с которого начинается месяц (0=Пн, 6=Вс)
    const startDayIndex = getDayIndex(firstDayOfMonth);
    
    // 3. Находим последнее число предыдущего месяца
    const lastDayOfPrevMonth = new Date(currentYear, currentMonth, 0).getDate();
    
    // 4. Определяем количество дней, которые нужно взять из предыдущего месяца
    const daysFromPrevMonth = startDayIndex; 
    
    // 5. Определяем последнее число текущего месяца
    const lastDayOfCurrentMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    
    const calendarDates: CalendarDateItem[] = [];

    // --- Добавляем дни предыдущего месяца (ui-datepicker-other-month) ---
    for (let i = daysFromPrevMonth - 1; i >= 0; i--) {
        calendarDates.push({
            date: lastDayOfPrevMonth - i,
            isCurrentMonth: false,
            isToday: false,
        });
    }

    // --- Добавляем дни текущего месяца ---
    for (let i = 1; i <= lastDayOfCurrentMonth; i++) {
        // Проверяем, является ли текущий день тем, который передан в пропсах (date)
        const isToday = (
            i === date.getDate() && 
            currentMonth === date.getMonth() && 
            currentYear === date.getFullYear()
        );
        
        calendarDates.push({
            date: i,
            isCurrentMonth: true,
            isToday: isToday,
        });
    }

    // --- Добавляем дни следующего месяца (ui-datepicker-other-month) ---
    // Добиваем до полного числа ячеек (обычно 42, кратное 7)
    const totalCells = Math.ceil(calendarDates.length / 7) * 7;
    const daysFromNextMonth = totalCells - calendarDates.length;

    for (let i = 1; i <= daysFromNextMonth; i++) {
        calendarDates.push({
            date: i,
            isCurrentMonth: false,
            isToday: false,
        });
    }
    
    return calendarDates;
};


// ===============================================
// 4. КОМПОНЕНТ CALENDAR (ФУНКЦИОНАЛЬНЫЙ TSX)
// ===============================================

const Calendar: React.FC<CalendarProps> = ({ date }) => {
    
    // Результат useMemo строго типизируется с помощью интерфейса CalendarData
    const { 
        dayOfWeek, dayNum, monthGenitive, year, 
        monthNominative, calendarData 
    }: CalendarData = useMemo(() => {
        const d = date;

        // Форматирование для Material Header
        const dayOfWeekIndex: number = d.getDay(); // 0=Вс, 1=Пн...
        const dayOfWeekName: string = WEEKDAYS_FULL[dayOfWeekIndex]; // Среда
        const dayNum: number = d.getDate(); // 8
        const monthGenitive: string = MONTHS_GENITIVE[d.getMonth()]; // Марта
        const year: number = d.getFullYear(); // 2017

        // Форматирование для Header
        const monthNominative: string = MONTHS_NOMINATIVE[d.getMonth()]; // Март
        
        // Данные для тела таблицы
        const calendarData: CalendarDateItem[] = getCalendarDates(d);

        return { 
            dayOfWeek: dayOfWeekName, 
            dayNum, 
            monthGenitive, 
            year, 
            monthNominative, 
            calendarData 
        };
    }, [date]);


    // Разделение массива дат на недели (по 7 элементов)
    // Типизируем массив массивов CalendarDateItem
    const weeks: CalendarDateItem[][] = [];
    for (let i = 0; i < calendarData.length; i += 7) {
        weeks.push(calendarData.slice(i, i + 7));
    }


    return (
        <div className="ui-datepicker">
            {/* --- Блок Material Header (верхняя часть с датой) --- */}
            <div className="ui-datepicker-material-header">
                {/* День недели (Среда) */}
                <div className="ui-datepicker-material-day">{dayOfWeek}</div>
                <div className="ui-datepicker-material-date">
                    {/* День месяца (8) */}
                    <div className="ui-datepicker-material-day-num">{dayNum}</div>
                    {/* Месяц в родительном падеже (Марта) */}
                    <div className="ui-datepicker-material-month">{monthGenitive}</div>
                    {/* Год (2017) */}
                    <div className="ui-datepicker-material-year">{year}</div>
                </div>
            </div>

            {/* --- Блок Header (заголовок месяца) --- */}
            <div className="ui-datepicker-header">
                <div className="ui-datepicker-title">
                    {/* Месяц в именительном падеже (Март) */}
                    <span className="ui-datepicker-month">{monthNominative}</span>
                    &nbsp;
                    {/* Год (2017) */}
                    <span className="ui-datepicker-year">{year}</span>
                </div>
            </div>

            {/* --- Блок Calendar (таблица) --- */}
            <table className="ui-datepicker-calendar">
                <colgroup>
                    {/* Создаем 7 колонок для дней недели */}
                    {DAYS_OF_WEEK.map((day, index) => (
                        <col key={index} className={index >= 5 ? 'ui-datepicker-week-end' : ''} />
                    ))}
                </colgroup>
                <thead>
                    <tr>
                        {/* Заголовки дней недели (Пн, Вт, Ср...) */}
                        {DAYS_OF_WEEK.map((day) => (
                            <th 
                                key={day} 
                                scope="col" 
                                title={WEEKDAYS_FULL[getDayIndex({ getDay: () => DAYS_OF_WEEK.indexOf(day) + 1 })]}
                            >
                                {day}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {/* Итерация по неделям */}
                    {weeks.map((week, weekIndex) => (
                        <tr key={weekIndex}>
                            {/* Итерация по дням недели */}
                            {week.map((day, dayIndex) => {
                                // Определяем классы для ячейки
                                let classes = '';
                                if (!day.isCurrentMonth) {
                                    classes += 'ui-datepicker-other-month';
                                }
                                if (day.isToday) {
                                    classes += ' ui-datepicker-today';
                                }
                                // Классы для выходных (Сб и Вс)
                                if (dayIndex === 5 || dayIndex === 6) {
                                    classes += ' ui-datepicker-week-end';
                                }
                                
                                return (
                                    <td key={dayIndex} className={classes}>
                                        {day.date}
                                    </td>
                                );
                            })}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};


// ===============================================
// 5. ГЛАВНЫЙ КОМПОНЕНТ APP (ИМИТАЦИЯ App.tsx)
// ===============================================

const App: React.FC = () => {
    // Тестовая дата: 8 марта 2017 (месяц 2 - это март)
    // Типизация переменной now
    const now: Date = new Date(2017, 2, 8); 

    return (
        <>
            {/* =============================================== */}
            {/* 6. ИМИТАЦИЯ: src/App.css (встроенные стили)    */}
            {/* =============================================== */}
            <style>{`
                /* Стилизация календаря (имитация ui-datepicker.css) */
                body {
                    font-family: 'Inter', sans-serif;
                    background: #eee;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    min-height: 100vh;
                    margin: 0;
                }

                .ui-datepicker {
                    width: 300px;
                    border-radius: 8px;
                    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
                    overflow: hidden;
                    background: white;
                }

                /* Material Header */
                .ui-datepicker-material-header {
                    background: #673ab7; /* Глубокий фиолетовый */
                    color: white;
                    padding: 20px;
                    display: flex;
                    flex-direction: column;
                    gap: 10px;
                }

                .ui-datepicker-material-day {
                    font-size: 1rem;
                    text-transform: uppercase;
                    opacity: 0.8;
                }

                .ui-datepicker-material-date {
                    display: flex;
                    flex-direction: column;
                }

                .ui-datepicker-material-day-num {
                    font-size: 3rem;
                    font-weight: 700;
                    line-height: 1;
                }

                .ui-datepicker-material-month,
                .ui-datepicker-material-year {
                    font-size: 1.1rem;
                    opacity: 0.9;
                }
                
                /* Header (Месяц и год над таблицей) */
                .ui-datepicker-header {
                    padding: 15px 20px;
                    border-bottom: 1px solid #eee;
                    text-align: center;
                }

                .ui-datepicker-title {
                    font-size: 1.2rem;
                    font-weight: 600;
                    color: #333;
                }
                
                /* Table (Календарь) */
                .ui-datepicker-calendar {
                    width: 100%;
                    border-collapse: collapse;
                    text-align: center;
                }

                .ui-datepicker-calendar th,
                .ui-datepicker-calendar td {
                    padding: 10px 0;
                    font-size: 0.9rem;
                    border: none;
                }

                .ui-datepicker-calendar th {
                    color: #757575;
                    text-transform: uppercase;
                    font-weight: 500;
                }
                
                /* Стили для дней */
                .ui-datepicker-calendar td {
                    cursor: pointer;
                    transition: background-color 0.2s;
                    position: relative;
                }

                .ui-datepicker-calendar td:hover:not(.ui-datepicker-today):not(.ui-datepicker-other-month) {
                    background-color: #f5f5f5;
                }

                /* Выделение текущего дня */
                .ui-datepicker-today {
                    color: white;
                    background-color: #673ab7;
                    border-radius: 50%;
                }

                .ui-datepicker-today::after {
                    content: '';
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    width: 30px;
                    height: 30px;
                    background-color: transparent;
                    border-radius: 50%;
                    z-index: -1; 
                }
                
                /* Дни других месяцев */
                .ui-datepicker-other-month {
                    color: #bdbdbd;
                }
                
                /* Выходные дни */
                .ui-datepicker-week-end th {
                    color: #e91e63; /* Красный цвет для выходных в заголовке */
                }
            `}</style>
            
            {/* Использование компонента Calendar */}
            <Calendar date={now} />
        </>
    );
};

export default App;