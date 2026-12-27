
import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import emailjs from '@emailjs/browser';

import {
  getCountries,
  getCountryCallingCode
} from 'libphonenumber-js';

interface BookingSelection {
  date: Date;
  time: string;
}

interface Country {
  name: string;
  code: string;
  flag: string;
  iso2: string;
  flagImage: string;
}

@Component({
  selector: 'app-lets-connect',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './lets-connect.html',
  styleUrl: './lets-connect.scss'
})
export class LetsConnect implements OnInit, OnDestroy {

  // CALENDAR
  currentDate = new Date();
  currentMonth = this.currentDate.getMonth();
  currentYear = this.currentDate.getFullYear();

  selectedDate: Date | null = null;
  selectedTime: string | null = null;
  selectedBooking: BookingSelection | null = null;

  bookingConfirmed = false;
  bookingError = '';

  wordCount = 0;

  private clockInterval: ReturnType<typeof setInterval> | null = null;

  // EMAIL VALIDATION
  emailPattern =
    "^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@" +
    "[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?" +
    "(?:\\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)*" +
    "\\.[A-Za-z]{2,63}$";

  // EMAILJS CONFIGURATION
  private readonly emailServiceId = 'service_3v6i2ox';
  private readonly emailTemplateId = 'template_p6vad55';
  private readonly emailPublicKey = 'uJMKOFHDwFva_VFYA';

  // GOOGLE MEET LINK
  readonly meetingLink = 'https://meet.google.com/ymh-xmdx-riq';

  // TEAM CONTACT DETAILS
  readonly teamEmail = 'YOUR_SUPPORT_EMAIL';
  readonly teamPhone = '+91 733 883 1885';

  // EMAIL STATUS
  emailSending = false;
  emailSent = false;
  emailError = '';

  // COUNTRY SELECTION
  selectedCountry = 'IN';

  countries: Country[] = this.loadCountries();

  private loadCountries(): Country[] {
    const displayNames = new Intl.DisplayNames(
      ['en'],
      { type: 'region' }
    );

    return getCountries()
      .map(country => {
        const iso2 = country.toLowerCase();

        return {
          iso2: country,
          name: displayNames.of(country) || country,
          code: `+${getCountryCallingCode(country)}`,
          flag: this.getFlagEmoji(country),
          flagImage: `https://flagcdn.com/w40/${iso2}.png`
        };
      })
      .sort((a, b) => a.name.localeCompare(b.name));
  }

  private getFlagEmoji(countryCode: string): string {
    return countryCode
      .toUpperCase()
      .replace(/[A-Z]/g, char =>
        String.fromCodePoint(char.charCodeAt(0) + 127397)
      );
  }

  get selectedCountryData(): Country | undefined {
    return this.countries.find(
      country => country.iso2 === this.selectedCountry
    );
  }

  onCountryChange(): void {
    const selected = this.selectedCountryData;

    if (selected) {
      this.formData.countryCode = selected.code;
    }
  }

  // CALENDAR DAYS
  weekDays = [
    'SUN', 'MON', 'TUE', 'WED',
    'THU', 'FRI', 'SAT'
  ];

  // AVAILABLE TIME SLOTS
  availableTimes = [
    '9:00 AM',
    '10:30 AM',
    '12:00 PM',
    '2:00 PM',
    '3:30 PM',
    '5:00 PM'
  ];

  // FORM DATA
  formData = {
    name: '',
    email: '',
    countryCode: '+91',
    mobile: '',
    message: ''
  };

  // INITIALIZATION
  ngOnInit(): void {
    this.clockInterval = setInterval(() => {
      this.currentDate = new Date();

      if (
        this.selectedBooking &&
        !this.isTimeAvailable(
          this.selectedBooking.date,
          this.selectedBooking.time
        )
      ) {
        this.resetSelection();

        this.bookingError =
          'This appointment time has passed. Please select another time.';
      }
    }, 30000);
  }

  // DESTROY INTERVAL
  ngOnDestroy(): void {
    if (this.clockInterval !== null) {
      clearInterval(this.clockInterval);
    }
  }

  // MONTH NAME
  get monthName(): string {
    return new Date(
      this.currentYear,
      this.currentMonth
    ).toLocaleString('en-US', {
      month: 'long'
    });
  }

  // NUMBER OF DAYS IN MONTH
  get daysInMonth(): number {
    return new Date(
      this.currentYear,
      this.currentMonth + 1,
      0
    ).getDate();
  }

  // FIRST DAY OF MONTH
  get startingDay(): number {
    return new Date(
      this.currentYear,
      this.currentMonth,
      1
    ).getDay();
  }

  // CALENDAR DAYS
  get calendarDays(): (number | null)[] {
    const days: (number | null)[] = [];

    for (let i = 0; i < this.startingDay; i++) {
      days.push(null);
    }

    for (let day = 1; day <= this.daysInMonth; day++) {
      days.push(day);
    }

    return days;
  }

  // PREVIOUS MONTH VALIDATION
  canGoPrevious(): boolean {
    return (
      this.currentYear > this.currentDate.getFullYear() ||
      (
        this.currentYear === this.currentDate.getFullYear() &&
        this.currentMonth > this.currentDate.getMonth()
      )
    );
  }

  // CHECK AVAILABLE DATE
  isAvailable(day: number): boolean {
    const date = new Date(
      this.currentYear,
      this.currentMonth,
      day
    );

    const today = new Date(this.currentDate);
    today.setHours(0, 0, 0, 0);

    if (date < today) {
      return false;
    }

    const weekday = date.getDay();

    // Disable Saturday and Sunday
    if (weekday === 0 || weekday === 6) {
      return false;
    }

    if (this.isSameDate(date, this.currentDate)) {
      return this.availableTimes.some(time =>
        this.isTimeAvailable(date, time)
      );
    }

    return true;
  }

  // CHECK SAME DATE
  isSameDate(date1: Date, date2: Date): boolean {
    return (
      date1.getFullYear() === date2.getFullYear() &&
      date1.getMonth() === date2.getMonth() &&
      date1.getDate() === date2.getDate()
    );
  }

  // CHECK AVAILABLE TIME
  isTimeAvailable(date: Date, time: string): boolean {
    const today = new Date(this.currentDate);
    today.setHours(0, 0, 0, 0);

    const selectedDay = new Date(date);
    selectedDay.setHours(0, 0, 0, 0);

    if (selectedDay < today) {
      return false;
    }

    if (!this.isSameDate(date, this.currentDate)) {
      return true;
    }

    const [timePart, period] = time.split(' ');
    const [hours, minutes] = timePart.split(':').map(Number);

    let hour24 = hours;

    if (period === 'PM' && hours !== 12) {
      hour24 += 12;
    }

    if (period === 'AM' && hours === 12) {
      hour24 = 0;
    }

    const slotDate = new Date(date);
    slotDate.setHours(hour24, minutes, 0, 0);

    return slotDate.getTime() > this.currentDate.getTime();
  }

  // CHECK SELECTED DATE
  isSelected(day: number): boolean {
    return !!this.selectedDate &&
      this.selectedDate.getDate() === day &&
      this.selectedDate.getMonth() === this.currentMonth &&
      this.selectedDate.getFullYear() === this.currentYear;
  }

  // SELECT DATE
  selectDate(day: number): void {
    if (!this.isAvailable(day)) {
      return;
    }

    this.selectedDate = new Date(
      this.currentYear,
      this.currentMonth,
      day
    );

    this.selectedTime = null;
    this.selectedBooking = null;

    this.bookingConfirmed = false;
    this.bookingError = '';
    this.emailError = '';
    this.emailSent = false;
  }

  // SELECT TIME
  selectTime(time: string): void {
    if (
      !this.selectedDate ||
      !this.isTimeAvailable(this.selectedDate, time)
    ) {
      return;
    }

    this.selectedTime = time;

    this.selectedBooking = {
      date: new Date(this.selectedDate),
      time
    };

    this.bookingConfirmed = false;
    this.bookingError = '';
    this.emailError = '';
    this.emailSent = false;
  }

  // PREVIOUS MONTH
  previousMonth(): void {
    if (!this.canGoPrevious()) {
      return;
    }

    this.currentMonth--;

    if (this.currentMonth < 0) {
      this.currentMonth = 11;
      this.currentYear--;
    }

    this.resetSelection();
  }

  // NEXT MONTH
  nextMonth(): void {
    this.currentMonth++;

    if (this.currentMonth > 11) {
      this.currentMonth = 0;
      this.currentYear++;
    }

    this.resetSelection();
  }

  // RESET BOOKING SELECTION
  resetSelection(): void {
    this.selectedDate = null;
    this.selectedTime = null;
    this.selectedBooking = null;

    this.bookingConfirmed = false;
    this.emailSent = false;
    this.emailError = '';
  }

  // CLEAN MOBILE NUMBER
  cleanMobileNumber(): void {
    this.formData.mobile = this.formData.mobile
      .replace(/\D/g, '')
      .slice(0, 10);
  }

  // MESSAGE WORD COUNT
  updateWordCount(): void {
    const message = this.formData.message.trim();

    this.wordCount = message
      ? message.split(/\s+/).length
      : 0;
  }

  // CONFIRM BOOKING AND SEND EMAIL
  async confirmBooking(form: NgForm): Promise<void> {

    this.updateWordCount();

    if (
      form.invalid ||
      this.wordCount > 200 ||
      !this.selectedBooking ||
      this.emailSending
    ) {
      form.control.markAllAsTouched();
      return;
    }

    // CHECK WHETHER SELECTED TIME IS STILL AVAILABLE
    if (
      !this.isTimeAvailable(
        this.selectedBooking.date,
        this.selectedBooking.time
      )
    ) {
      this.bookingError =
        'This time slot is no longer available. Please select another appointment.';

      this.resetSelection();
      return;
    }

    this.emailSending = true;
    this.emailError = '';
    this.emailSent = false;
    this.bookingConfirmed = false;
    this.bookingError = '';

    // FORMAT BOOKING DATE
    const bookingDate = this.selectedBooking.date.toLocaleDateString(
      'en-IN',
      {
        day: '2-digit',
        month: 'long',
        year: 'numeric'
      }
    );

    // EMAILJS TEMPLATE VARIABLES
    const bookingDetails = {
      to_email: this.formData.email,
      to_name: this.formData.name,

      customer_email: this.formData.email,

      customer_phone:
        `${this.formData.countryCode} ${this.formData.mobile}`,

      booking_date: bookingDate,
      booking_time: this.selectedBooking.time,

      customer_message: this.formData.message,

      // GOOGLE MEET LINK
      meeting_link: this.meetingLink
    };

    try {

      // SEND CONFIRMATION EMAIL
      await emailjs.send(
        this.emailServiceId,
        this.emailTemplateId,
        bookingDetails,
        {
          publicKey: this.emailPublicKey
        }
      );

      // SUCCESS
      this.emailSent = true;
      this.bookingConfirmed = true;

      this.bookingError = '';
      this.emailError = '';

      console.log(
        'Booking confirmation email sent successfully.'
      );

    } catch (error) {

      // ERROR
      console.error('Email sending failed:', error);

      this.emailError =
        'We could not send your confirmation email. Please try again.';

    } finally {

      this.emailSending = false;

    }
  }
}
