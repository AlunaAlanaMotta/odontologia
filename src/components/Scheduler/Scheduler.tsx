"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { FadeUp } from "@/components/FadeUp";
import { useScheduler } from "@/hooks/useScheduler";
import styles from "./Scheduler.module.css";

const whatsappNumber = "5511999999999";

const services = [
  "Implantes dentários",
  "Clareamento dental",
  "Ortodontia",
  "Lentes e estética",
  "Prevenção e limpeza",
  "Urgências odontológicas",
];

const schedulerSchema = z.object({
  fullName: z.string().min(3, "Informe seu nome completo."),
  phone: z
    .string()
    .min(14, "Informe um telefone válido.")
    .regex(/^\(\d{2}\) \d{4,5}-\d{4}$/, "Use o formato (11) 99999-9999."),
  email: z.string().email("Informe um email válido."),
  service: z.string().min(1, "Escolha um serviço."),
  date: z.string().min(1, "Escolha uma data."),
  time: z.string().min(1, "Escolha um horário."),
});

type SchedulerFormData = z.infer<typeof schedulerSchema>;

function formatPhone(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 11);

  if (digits.length <= 2) {
    return digits;
  }

  if (digits.length <= 6) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  }

  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }

  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

function formatSelectedDate(dateValue: string) {
  const [year, month, day] = dateValue.split("-").map(Number);
  const date = new Date(year, month - 1, day);

  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(date);
}

function getDateValue(date: Date) {
  return date.toISOString().split("T")[0];
}

export function Scheduler() {
  const scheduler = useScheduler();
  const {
    control,
    formState: { errors },
    handleSubmit,
    register,
    setValue,
  } = useForm<SchedulerFormData>({
    resolver: zodResolver(schedulerSchema),
    defaultValues: {
      date: "",
      email: "",
      fullName: "",
      phone: "",
      service: "",
      time: "",
    },
  });
  const selectedDateValue = useWatch({ control, name: "date" });
  const selectedTimeValue = useWatch({ control, name: "time" });

  useEffect(() => {
    if (!scheduler.selectedDate) {
      return;
    }

    setValue("date", getDateValue(scheduler.selectedDate), {
      shouldDirty: true,
      shouldValidate: true,
    });
    setValue("time", "", { shouldDirty: true, shouldValidate: true });
  }, [scheduler.selectedDate, setValue]);

  useEffect(() => {
    setValue("time", scheduler.selectedTime, {
      shouldDirty: true,
      shouldValidate: true,
    });
  }, [scheduler.selectedTime, setValue]);

  function onSubmit(data: SchedulerFormData) {
    const message = [
      "Olá! Gostaria de agendar uma avaliação odontológica.",
      "",
      `Nome: ${data.fullName}`,
      `Telefone: ${data.phone}`,
      `Email: ${data.email}`,
      `Serviço desejado: ${data.service}`,
      `Data: ${formatSelectedDate(data.date)}`,
      `Horário: ${data.time}`,
    ].join("\n");

    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

  return (
    <section className={styles.section} id="agendar" aria-labelledby="scheduler-title">
      <div className={styles.inner}>
        <FadeUp
          className={`${styles.header} ${styles.reveal}`}
          visibleClassName={styles.isVisible}
        >
          <p className={styles.eyebrow}>Agendamento</p>
          <h2 id="scheduler-title">Escolha o melhor dia para cuidar do seu sorriso.</h2>
          <p>
            Selecione data, horário e tratamento. Ao enviar, abriremos o
            WhatsApp com sua solicitação pronta para confirmação.
          </p>
        </FadeUp>

        <FadeUp
          className={`${styles.schedulerCard} ${styles.reveal}`}
          visibleClassName={styles.isVisible}
          delay={120}
        >
          <div className={styles.calendarPanel}>
            <div className={styles.panelTopline}>
              <span>Calendário</span>
              <small>Domingos indisponíveis</small>
            </div>

            <div className={styles.calendarHeader}>
              <button
                className={styles.monthButton}
                type="button"
                onClick={scheduler.goToPreviousMonth}
                aria-label="Mês anterior"
              >
                ‹
              </button>
              <strong>{scheduler.monthLabel}</strong>
              <button
                className={styles.monthButton}
                type="button"
                onClick={scheduler.goToNextMonth}
                aria-label="Próximo mês"
              >
                ›
              </button>
            </div>

            <div className={styles.weekdays} aria-hidden="true">
              <span>Dom</span>
              <span>Seg</span>
              <span>Ter</span>
              <span>Qua</span>
              <span>Qui</span>
              <span>Sex</span>
              <span>Sáb</span>
            </div>

            <div className={styles.daysGrid}>
              {scheduler.calendarDays.map((day) => {
                const isDisabled = scheduler.isDateDisabled(day.date);
                const isSelected =
                  scheduler.selectedDate &&
                  getDateValue(scheduler.selectedDate) === day.dateValue;

                return (
                  <button
                    className={`${styles.dayButton} ${
                      !day.isCurrentMonth ? styles.outsideMonth : ""
                    } ${day.isToday ? styles.today : ""} ${
                      isSelected ? styles.selectedDay : ""
                    }`}
                    type="button"
                    key={day.dateValue}
                    disabled={isDisabled}
                    onClick={() => scheduler.selectDate(day.date)}
                  >
                    {day.dayNumber}
                  </button>
                );
              })}
            </div>

            <div className={styles.timePanel}>
              <span>Horários disponíveis</span>
              <div className={styles.timesGrid}>
                {scheduler.availableTimes.map((time) => (
                  <button
                    className={`${styles.timeButton} ${
                      selectedTimeValue === time ? styles.selectedTime : ""
                    }`}
                    type="button"
                    key={time}
                    disabled={!selectedDateValue}
                    onClick={() => scheduler.setSelectedTime(time)}
                  >
                    {time}
                  </button>
                ))}
              </div>
              {errors.date ? <p className={styles.error}>{errors.date.message}</p> : null}
              {errors.time ? <p className={styles.error}>{errors.time.message}</p> : null}
            </div>
          </div>

          <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
            <div className={styles.panelTopline}>
              <span>Dados do paciente</span>
              <small>Confirmação via WhatsApp</small>
            </div>

            <label>
              <span>Nome completo</span>
              <input type="text" placeholder="Seu nome" {...register("fullName")} />
              {errors.fullName ? <small>{errors.fullName.message}</small> : null}
            </label>

            <div className={styles.formRow}>
              <label>
                <span>Telefone</span>
                <Controller
                  control={control}
                  name="phone"
                  render={({ field }) => (
                    <input
                      type="tel"
                      placeholder="(11) 99999-9999"
                      value={field.value}
                      onBlur={field.onBlur}
                      name={field.name}
                      ref={field.ref}
                      onChange={(event) => field.onChange(formatPhone(event.target.value))}
                    />
                  )}
                />
                {errors.phone ? <small>{errors.phone.message}</small> : null}
              </label>

              <label>
                <span>Email</span>
                <input type="email" placeholder="voce@email.com" {...register("email")} />
                {errors.email ? <small>{errors.email.message}</small> : null}
              </label>
            </div>

            <label>
              <span>Serviço desejado</span>
              <select {...register("service")}>
                <option value="">Selecione</option>
                {services.map((service) => (
                  <option value={service} key={service}>
                    {service}
                  </option>
                ))}
              </select>
              {errors.service ? <small>{errors.service.message}</small> : null}
            </label>

            <input type="hidden" {...register("date")} />
            <input type="hidden" {...register("time")} />

            <div className={styles.summary}>
              <span>Selecionado</span>
              <strong>
                {selectedDateValue
                  ? `${formatSelectedDate(selectedDateValue)}${
                      selectedTimeValue ? ` às ${selectedTimeValue}` : ""
                    }`
                  : "Escolha uma data no calendário"}
              </strong>
            </div>

            <button className={styles.submitButton} type="submit">
              Enviar pelo WhatsApp
            </button>
          </form>
        </FadeUp>
      </div>
    </section>
  );
}
