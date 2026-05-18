"use client";

import { useMemo, useState } from "react";

const availableTimes = ["08:00", "09:00", "10:00", "14:00", "15:00", "16:00"];

function startOfDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function isSameDay(firstDate: Date, secondDate: Date) {
  return (
    firstDate.getFullYear() === secondDate.getFullYear() &&
    firstDate.getMonth() === secondDate.getMonth() &&
    firstDate.getDate() === secondDate.getDate()
  );
}

function formatDateValue(date: Date) {
  return date.toISOString().split("T")[0];
}

function buildCalendarDays(monthDate: Date) {
  const year = monthDate.getFullYear();
  const month = monthDate.getMonth();
  const firstDayOfMonth = new Date(year, month, 1);
  const startOffset = firstDayOfMonth.getDay();
  const startDate = new Date(year, month, 1 - startOffset);

  return Array.from({ length: 42 }, (_, index) => {
    const date = new Date(startDate);
    date.setDate(startDate.getDate() + index);

    return {
      date,
      dateValue: formatDateValue(date),
      dayNumber: date.getDate(),
      isCurrentMonth: date.getMonth() === month,
      isToday: isSameDay(date, new Date()),
    };
  });
}

export function useScheduler() {
  const today = startOfDay(new Date());
  const [currentMonth, setCurrentMonth] = useState(
    () => new Date(today.getFullYear(), today.getMonth(), 1),
  );
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState("");

  const calendarDays = useMemo(() => buildCalendarDays(currentMonth), [currentMonth]);

  function isDateDisabled(date: Date) {
    const normalizedDate = startOfDay(date);

    return normalizedDate < today || date.getDay() === 0;
  }

  function selectDate(date: Date) {
    if (isDateDisabled(date)) {
      return;
    }

    setSelectedDate(date);
    setSelectedTime("");
  }

  function goToPreviousMonth() {
    setCurrentMonth((month) => new Date(month.getFullYear(), month.getMonth() - 1, 1));
  }

  function goToNextMonth() {
    setCurrentMonth((month) => new Date(month.getFullYear(), month.getMonth() + 1, 1));
  }

  const monthLabel = new Intl.DateTimeFormat("pt-BR", {
    month: "long",
    year: "numeric",
  }).format(currentMonth);

  return {
    availableTimes,
    calendarDays,
    goToNextMonth,
    goToPreviousMonth,
    isDateDisabled,
    monthLabel,
    selectDate,
    selectedDate,
    selectedTime,
    setSelectedTime,
  };
}
