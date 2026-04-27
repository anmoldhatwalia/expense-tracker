import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class AnalyticsService {
  
  api = 'http://localhost:3000/api/analytics'

  constructor(private http : HttpClient) { }
  getMonthly(){
    return this.http.get(`${this.api}/monthly`);
  }
  
  getCategory(){
    return this.http.get(`${this.api}/category`)
  }
}
