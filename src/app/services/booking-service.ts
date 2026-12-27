
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface BookingRequest {
  name: string;
  email: string;
  mobile: string;
  projectDetails: string;
  bookingDate: string;
  bookingTime: string;
}

export interface BookingResponse {
  id: number;
  name: string;
  email: string;
  mobile: string;
  projectDetails: string;
  bookingDate: string;
  bookingTime: string;
  status: string;
  createdAt: string;
}

@Injectable({
  providedIn: 'root'
})
export class BookingService {

  private http = inject(HttpClient);

  private apiUrl = 'http://localhost:8080/api/bookings';

  createBooking(
    booking: BookingRequest
  ): Observable<BookingResponse> {

    return this.http.post<BookingResponse>(
      this.apiUrl,
      booking
    );
  }
}
